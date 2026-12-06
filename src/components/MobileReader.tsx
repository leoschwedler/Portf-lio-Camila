import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { anchors, pages, person, spreadLabels, spreadOf } from '../data/portfolio';
import { useReducedMotion, useSize } from '../hooks/useMedia';
import { ContactScene } from './ContactScene';
import { ArrowLeft, ArrowRight, Download, Mail } from './Icons';
import { PageContent } from './PageContent';

// Celular: o mesmo livro do computador, mas mostrando uma página por vez.
// Arraste para o lado (ou toque nas bordas / nas setas) e a folha vira por cima da lombada.

const PAGE_W = 600;
const PAGE_H = 690;
const N = pages.length;
const LAST = N - 1;
const FLIP_MS = 800;
const STAGGER_MS = 45;
const FLIP = `transform ${FLIP_MS}ms cubic-bezier(0.45, 0.05, 0.25, 1)`;
const CONTENTS = pages.findIndex((p) => p.kind === 'contents');

const clamp = (n: number) => Math.max(0, Math.min(LAST, n));
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

/** Primeira página de uma dupla do livro (no celular, cada dupla vira duas páginas seguidas). */
const pageOfSpread = (s: number) => (s <= 0 ? 0 : clamp(2 * s - 1));
const pageOfAnchor = (name: string) => (name === 'sumario' ? CONTENTS : anchors[name] === undefined ? 0 : pageOfSpread(anchors[name]));
const hashToPage = () => pageOfAnchor(decodeURIComponent(window.location.hash.slice(1)));
const pageToHash = (p: number) => Object.entries(anchors).find(([, v]) => v === spreadOf(p))?.[0];

/** Espessura do bloco de folhas que ainda faltam (1 px por folha, até 6). */
const stack = (n: number) => {
  const layers: string[] = [];
  for (let k = 1; k <= Math.min(n, 6); k++) layers.push(`${k}px ${k}px 0 ${k % 2 ? '#ddd6cc' : '#f4f1ec'}`);
  return layers.length ? layers.join(', ') : 'none';
};

type Drag = { id: number; x: number; y: number; t: number; dir: 0 | 1 | -1; prog: number };

export function MobileReader() {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const { width, height } = useSize(stageRef);
  // antes de medir o palco, estima pela janela (evita desenhar as páginas num tamanho errado)
  const w = width || window.innerWidth;
  const h = height || window.innerHeight - 140;
  const scale = Math.max(0.2, Math.min((w - 28) / PAGE_W, (h - 20) / PAGE_H, 1.25));

  const [state, setState] = useState(() => {
    const p = hashToPage();
    return { page: p, from: p, turning: false };
  });
  const { page, from, turning } = state;
  const current = useRef(page);
  current.current = page;
  const timer = useRef<number | undefined>(undefined);

  const goTo = useCallback((target: number) => {
    const to = clamp(target);
    const prev = current.current;
    if (to === prev) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState((s) => ({ ...s, turning: false })), FLIP_MS + Math.abs(to - prev) * STAGGER_MS + 60);
    current.current = to;
    setState({ page: to, from: prev, turning: true });
  }, []);

  // "Entre em contato": folheia até a contracapa e abre a mesma tela de contatos do computador.
  const [contact, setContact] = useState(false);
  const contactTimer = useRef<number | undefined>(undefined);
  const openContact = useCallback(() => {
    if (contactTimer.current) return;
    const wait = current.current === LAST ? 150 : FLIP_MS + (LAST - current.current) * STAGGER_MS + 300;
    goTo(LAST);
    contactTimer.current = window.setTimeout(() => { contactTimer.current = undefined; setContact(true); }, wait);
  }, [goTo]);
  const closeContact = useCallback(() => { setContact(false); goTo(0); }, [goTo]);

  // Arrastar com o dedo para virar a página.
  const drag = useRef<Drag | null>(null);
  const [dragView, setDragView] = useState<{ dir: 1 | -1; prog: number } | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const suppressClick = useRef(false);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    if (e.button !== 0 || zoomed) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dir: 0, prog: 0 };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (d.dir === 0) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
      const dir = dx < 0 ? 1 : -1;
      if ((dir === 1 && current.current >= LAST) || (dir === -1 && current.current <= 0)) { drag.current = null; return; }
      d.dir = dir;
      suppressClick.current = true; // depois de arrastar, o dedo não "clica" no que estava embaixo
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    d.prog = clamp01((d.dir === 1 ? -dx : dx) / (PAGE_W * scale * 0.85));
    setDragView({ dir: d.dir, prog: d.prog });
  };

  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId || d.dir === 0) return;
    const flick = performance.now() - d.t < 280 && d.prog > 0.06;
    setDragView(null);
    if (d.prog > 0.3 || flick) goTo(current.current + d.dir);
  };

  // Toque: nas bordas da página vira a folha (links e botões continuam funcionando).
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) { suppressClick.current = false; e.preventDefault(); e.stopPropagation(); return; }
    if ((e.target as HTMLElement).closest('a, button')) return;
    const r = bookRef.current?.getBoundingClientRect();
    if (!r || e.clientY < r.top || e.clientY > r.bottom) return;
    const fx = (e.clientX - r.left) / r.width;
    if (fx > 0.7) goTo(current.current + 1);
    else if (fx < 0.3) goTo(current.current - 1);
  };

  const onCancel = () => { drag.current = null; setDragView(null); };

  // Com a página ampliada (pinça), o dedo serve para passear pela imagem, não para folhear.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const on = () => setZoomed(vv.scale > 1.02);
    vv.addEventListener('resize', on);
    return () => vv.removeEventListener('resize', on);
  }, []);

  // Teclado (celular com teclado ou tablet).
  useEffect(() => {
    if (contact) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current.current + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current.current - 1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(LAST); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [contact, goTo]);

  // URL ↔ página: #oasis, #hotel… abrem direto no projeto, como no computador.
  useEffect(() => {
    const onHash = () => goTo(hashToPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [goTo]);
  useEffect(() => {
    const h = pageToHash(page);
    window.history.replaceState(null, '', h && page !== 0 ? `#${h}` : window.location.pathname);
  }, [page]);

  // Pré-carrega as imagens das próximas páginas.
  useEffect(() => {
    for (let i = page; i <= Math.min(LAST, page + 2); i++) {
      document.querySelectorAll<HTMLImageElement>(`[data-leaf="${i}"] img`).forEach((img) => { img.loading = 'eager'; });
    }
  }, [page]);

  useEffect(() => () => { window.clearTimeout(timer.current); window.clearTimeout(contactTimer.current); }, []);

  const lo = Math.min(from, page);
  const hi = Math.max(from, page);
  const label = spreadLabels[spreadOf(page)];
  const nav = { goTo: (s: number) => goTo(pageOfSpread(s)) };

  return (
    <div className={`app m-app${contact ? ' contact-open' : ''}`}>
      <header className="m-top">
        <span className="brand">{person.short}</span>
        <div className="m-actions">
          <a className="dl compact" href={person.pdf.href} download={person.pdf.file} aria-label="Baixar portfólio em PDF">
            <span className="dl-ic"><Download size={16} /></span><span className="dl-txt">PDF</span>
          </a>
          <button className="dl dl-dark compact" onClick={openContact}>
            <span className="dl-ic"><Mail size={16} /></span><span className="dl-txt">Contato</span>
          </button>
        </div>
      </header>

      <div
        ref={stageRef}
        className="m-stage"
        style={{ touchAction: zoomed ? 'auto' : 'pan-y pinch-zoom' }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onCancel}
        onClickCapture={onClick}
        onDragStart={(e) => e.preventDefault()}
      >
        <div ref={bookRef} className="m-book" style={{ width: PAGE_W * scale, height: PAGE_H * scale }}>
          <div className="m-shadow" aria-hidden />
          <div className="m-stack" aria-hidden style={{ boxShadow: stack(LAST - page) }} />
          {/* zoom (e não transform: scale) para o texto e as imagens saírem nítidos no tamanho final */}
          <div className="m-pages" style={{ zoom: scale }}>
            {pages.map((_, i) => {
              const dragging = !!dragView && (dragView.dir === 1 ? i === page : i === page - 1);
              const moving = turning && i >= lo && i < hi;
              const delay = moving ? (page > from ? i - lo : hi - 1 - i) * STAGGER_MS : 0;
              const angle = dragging ? -180 * (dragView!.dir === 1 ? dragView!.prog : 1 - dragView!.prog) : i < page ? -180 : 0;
              // só a página aberta, a de baixo e as que estão virando precisam aparecer
              const visible = (i >= page && i <= page + 1) || dragging || moving;
              const shade = dragging ? 0.05 + 0.2 * Math.sin(Math.PI * dragView!.prog) : moving ? 0.14 : 0;
              return (
                <div
                  key={i}
                  data-leaf={i}
                  className="m-leaf"
                  style={{
                    zIndex: N - i,
                    transform: `rotateY(${angle}deg)`,
                    transition: reduced || dragging ? 'none' : `${FLIP} ${delay}ms`,
                    visibility: visible ? 'visible' : 'hidden',
                  }}
                >
                  <div className="face front" aria-hidden={i !== page} inert={i !== page}>
                    <PageContent index={i} nav={nav} />
                    {i > 0 && i < LAST && <div className="gutter" aria-hidden />}
                    <div className="shade" aria-hidden style={{ opacity: shade }} />
                  </div>
                  <div className="face back m-back" aria-hidden />
                </div>
              );
            })}
          </div>
          {page < LAST && <div className="curl curl-next" aria-hidden style={{ opacity: dragView || turning ? 0 : undefined }} />}
          {page > 0 && <div className="curl curl-prev" aria-hidden style={{ opacity: dragView || turning ? 0 : undefined }} />}
        </div>
      </div>

      <nav className="m-nav" aria-label="Navegação do portfólio">
        <button className="m-arrow" onClick={() => goTo(page - 1)} disabled={page === 0} aria-label="Página anterior"><ArrowLeft size={20} /></button>
        <div className="m-info" aria-live="polite">
          <span className="m-label">{label}</span>
          <span className="m-count">{page === 0 ? 'Arraste para o lado para folhear' : `Página ${page + 1} de ${N}`}</span>
        </div>
        <button className="m-sum" onClick={() => goTo(CONTENTS)}>Sumário</button>
        <button className="m-arrow" onClick={() => goTo(page + 1)} disabled={page === LAST} aria-label="Próxima página"><ArrowRight size={20} /></button>
      </nav>

      {contact && <ContactScene onClose={closeContact} />}
    </div>
  );
}
