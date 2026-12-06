import { useCallback, useEffect, useRef, useState } from 'react';
import { Book } from './components/Book';
import { NavBar, TopBar } from './components/Chrome';
import { MobileReader } from './components/MobileReader';
import { SHEETS, SPREADS, anchors } from './data/portfolio';
import { useMediaQuery } from './hooks/useMedia';

const clamp = (n: number) => Math.max(0, Math.min(SHEETS, n));
const hashToSpread = () => anchors[decodeURIComponent(window.location.hash.slice(1))] ?? 0;
const spreadToHash = (s: number) => Object.entries(anchors).find(([, v]) => v === s)?.[0];

export default function App() {
  const mobile = useMediaQuery('(max-width: 899px)');
  const [state, setState] = useState(() => {
    const s = hashToSpread();
    return { spread: s, from: s, turning: false };
  });
  const timer = useRef<number | undefined>(undefined);
  const current = useRef(state.spread);
  current.current = state.spread;

  const goTo = useCallback((target: number) => {
    const to = clamp(target);
    const prev = current.current;
    if (to === prev) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState((s) => ({ ...s, turning: false })), 1000 + Math.abs(to - prev) * 90);
    current.current = to;
    setState({ spread: to, from: prev, turning: true });
  }, []);

  // Teclado: ← → folheiam, Home/End vão à capa e à contracapa.
  useEffect(() => {
    if (mobile) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(state.spread + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(state.spread - 1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(SPREADS - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobile, state.spread, goTo]);

  // URL ↔ página: #oasis, #hotel, #contato… abrem direto no projeto.
  useEffect(() => {
    const onHash = () => goTo(hashToSpread());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [goTo]);
  useEffect(() => {
    const h = spreadToHash(state.spread);
    const url = h && state.spread !== 0 ? `#${h}` : window.location.pathname;
    window.history.replaceState(null, '', url);
  }, [state.spread]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (mobile) return <MobileReader />;

  return (
    <div className="app">
      <TopBar onContact={() => goTo(anchors.contato)} />
      <Book spread={state.spread} from={state.from} turning={state.turning} goTo={goTo} />
      <NavBar spread={state.spread} goTo={goTo} />
    </div>
  );
}
