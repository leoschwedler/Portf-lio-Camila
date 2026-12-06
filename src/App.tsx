import { useCallback, useEffect, useRef, useState } from 'react';
import { Book } from './components/Book';
import { NavBar, TopBar } from './components/Chrome';
import { ContactScene } from './components/ContactScene';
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
  const [contact, setContact] = useState(false);
  const contactTimer = useRef<number | undefined>(undefined);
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

  // "Entre em contato": o livro se fecha e a cena 3D de contatos entra.
  const openContact = useCallback(() => {
    if (contactTimer.current) return;
    const wait = current.current === SHEETS ? 200 : 1000 + SHEETS * 90 + 450;
    goTo(SHEETS); // folheia tudo até a contracapa…
    contactTimer.current = window.setTimeout(() => { contactTimer.current = undefined; setContact(true); }, wait); // …e então abre os contatos
  }, [goTo]);
  const closeContact = useCallback(() => { setContact(false); goTo(0); }, [goTo]);

  // Teclado: ← → folheiam, Home/End vão à capa e à contracapa.
  useEffect(() => {
    if (mobile || contact) return;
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
  }, [mobile, contact, state.spread, goTo]);

  // URL ↔ página: #oasis, #hotel, #contato… abrem direto no projeto.
  // (no celular, o MobileReader cuida disso com as páginas avulsas)
  useEffect(() => {
    if (mobile) return;
    const onHash = () => goTo(hashToSpread());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [mobile, goTo]);
  useEffect(() => {
    if (mobile) return;
    const h = spreadToHash(state.spread);
    const url = h && state.spread !== 0 ? `#${h}` : window.location.pathname;
    window.history.replaceState(null, '', url);
  }, [mobile, state.spread]);

  useEffect(() => () => { window.clearTimeout(timer.current); window.clearTimeout(contactTimer.current); }, []);

  if (mobile) return <MobileReader />;

  return (
    <div className={`app${contact ? ' contact-open' : ''}`}>
      <TopBar onContact={openContact} />
      <Book spread={state.spread} from={state.from} turning={state.turning} goTo={goTo} />
      <NavBar spread={state.spread} goTo={goTo} />
      {contact && <ContactScene onClose={closeContact} />}
    </div>
  );
}
