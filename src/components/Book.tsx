import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { SHEETS } from '../data/portfolio';
import { useReducedMotion, useSize } from '../hooks/useMedia';
import { PageContent } from './PageContent';

const PAGE_W = 600;
const PAGE_H = 690;
const FLIP = 'transform 0.95s cubic-bezier(0.45, 0.05, 0.25, 1)';
const STAGGER_MS = 90;
const Z_STEP = 0.1;

type Props = {
  spread: number;            // 0 = capa … SHEETS = contracapa
  from: number;              // estado anterior (para o efeito de folhear várias páginas)
  turning: boolean;
  goTo: (spread: number) => void;
};

/** Sombra de espessura: 1 px por folha empilhada (até 7) em cada lado. */
const stack = (n: number, dir: 1 | -1) => {
  const layers: string[] = [];
  for (let k = 1; k <= Math.min(n, 7); k++) layers.push(`${dir * k}px ${k}px 0 ${k % 2 ? '#ddd6cc' : '#f4f1ec'}`);
  return layers.length ? layers.join(', ') : 'none';
};

type Drag = { i: number; dir: 1 | -1; p: number; startX: number; moved: boolean };
type Zone = 'next' | 'prev' | null;
const EDGE = 52;   // faixa livre na borda externa da página (px do livro)
const CORNER = 96; // canto inferior, como num livro de verdade

export function Book({ spread, from, turning, goTo }: Props) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const { width, height } = useSize(stageRef);
  const [drag, setDrag] = useState<Drag | null>(null);
  const suppressClick = useRef(false);
  const [zone, setZone] = useState<Zone>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Escala o livro (base 1200 × 690) para caber no palco.
  const scale = width && height ? Math.min((width - 120) / (PAGE_W * 2), (height - 70) / (PAGE_H * 1.02), 0.88) : 1;

  const tx = spread === 0 ? -PAGE_W / 2 : spread === SHEETS ? PAGE_W / 2 : 0;
  const lo = Math.min(from, spread);
  const hi = Math.max(from, spread);

  // Descobre se o ponteiro está na borda/canto de uma página que pode ser virada.
  const zoneAt = (e: PointerEvent): Zone => {
    const r = bookRef.current?.getBoundingClientRect();
    if (!r) return null;
    const k = r.width / (PAGE_W * 2);
    const x = (e.clientX - r.left) / k;
    const y = (e.clientY - r.top) / k;
    if (y < 0 || y > PAGE_H) return null;
    const corner = y > PAGE_H - CORNER;
    if (spread < SHEETS && x >= PAGE_W * 2 - (corner ? CORNER : EDGE) && x <= PAGE_W * 2) return 'next';
    if (spread > 0 && x >= 0 && x <= (corner ? CORNER : EDGE)) return 'prev';
    return null;
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    suppressClick.current = false;
    const z = zoneAt(e);
    if (!z) return;
    suppressClick.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ i: z === 'next' ? spread : spread - 1, dir: z === 'next' ? 1 : -1, p: 0, startX: e.clientX, moved: false });
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!reduced) {
      const sr = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - sr.left) / sr.width - 0.5;
      const y = (e.clientY - sr.top) / sr.height - 0.5;
      if (Math.abs(x - tilt.x) + Math.abs(y - tilt.y) > 0.02) setTilt({ x, y });
    }
    if (!drag) { setZone(zoneAt(e)); return; }
    const r = bookRef.current?.getBoundingClientRect();
    if (!r) return;
    const span = (r.width / (PAGE_W * 2)) * PAGE_W * 1.15;
    const dx = e.clientX - drag.startX;
    const p = Math.max(0, Math.min(1, (drag.dir === 1 ? -dx : dx) / span));
    setDrag({ ...drag, p, moved: drag.moved || Math.abs(dx) > 6 });
  };

  const onUp = () => {
    if (!drag) return;
    const flip = !drag.moved || drag.p > 0.3;
    setDrag(null);
    if (flip) goTo(spread + drag.dir);
  };

  // O hit-test nativo do Chrome falha em faces viradas quando o livro está inclinado.
  // Se o clique não caiu num link/botão, procura um sob o cursor pelas posições reais.
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) { suppressClick.current = false; return; }
    if ((e.target as HTMLElement).closest('a, button')) return;
    const els = e.currentTarget.querySelectorAll<HTMLElement>('.face:not([inert]) a, .face:not([inert]) button');
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { el.click(); return; }
    }
  };

  // Pré-carrega as imagens da próxima dupla.
  useEffect(() => {
    const next = document.querySelectorAll<HTMLImageElement>(`[data-sheet="${spread}"] img, [data-sheet="${spread + 1}"] img`);
    next.forEach((img) => { img.loading = 'eager'; });
  }, [spread]);

  const cursor = drag ? 'grabbing' : zone ? 'grab' : undefined;

  return (
    <div
      ref={stageRef}
      className="stage"
      style={{ cursor }}
      onClick={onClick}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={() => setDrag(null)}
      onPointerLeave={() => { setTilt({ x: 0, y: 0 }); if (!drag) setZone(null); }}
    >
      <div className="book-scale" style={{ zoom: scale }}>
        <div ref={bookRef} className="book" style={{ transform: `translateX(${tx}px) rotateX(${(-tilt.y * 12).toFixed(2)}deg) rotateY(${(tilt.x * 18).toFixed(2)}deg)` }}>
          <div className="book-shadow" aria-hidden style={{ left: spread === 0 ? PAGE_W : 0, width: spread === 0 || spread === SHEETS ? PAGE_W : PAGE_W * 2 }} />
          <div className="page-stack" aria-hidden style={{ left: 0, boxShadow: stack(spread, -1), opacity: spread > 0 ? 1 : 0 }} />
          <div className="page-stack" aria-hidden style={{ left: PAGE_W, boxShadow: stack(SHEETS - spread, 1), opacity: spread < SHEETS ? 1 : 0 }} />

          {Array.from({ length: SHEETS }, (_, i) => {
            const flipped = i < spread;
            const dragging = drag?.i === i;
            const moving = i >= lo && i < hi;
            const delay = moving ? (spread > from ? i - lo : hi - 1 - i) * STAGGER_MS : 0;
            // profundidade mínima: só decide a ordem das folhas, sem distorcer o alinhamento
            const z = dragging ? (SHEETS + 2) * Z_STEP : (flipped ? i + 1 : SHEETS - i) * Z_STEP;
            const angle = dragging ? (drag.dir === 1 ? -180 * drag.p : -180 * (1 - drag.p)) : flipped ? -180 : 0;
            return (
              <div
                key={i}
                data-sheet={i}
                className="sheet"
                style={{ transform: `translateZ(${z}px) rotateY(${angle}deg)`, transition: reduced || dragging ? 'none' : `${FLIP} ${delay}ms` }}
              >
                {(['front', 'back'] as const).map((side) => {
                  const index = 2 * i + (side === 'back' ? 1 : 0);
                  // só as duas faces da dupla aberta recebem foco e cliques do teclado
                  const shown = side === 'front' ? !flipped && i === spread : flipped && i === spread - 1;
                  return (
                    <div key={side} className={`face ${side}`} aria-hidden={!shown} inert={!shown}>
                      <PageContent index={index} nav={{ goTo }} />
                      {index > 0 && index < SHEETS * 2 - 1 && <div className="gutter" aria-hidden />}
                      <div className="shade" aria-hidden style={{ opacity: dragging ? 0.05 + 0.2 * Math.sin(Math.PI * drag.p) : turning && moving ? 0.16 : 0 }} />
                    </div>
                  );
                })}
              </div>
            );
          })}

          {/* canto dobrado: convida a arrastar */}
          {spread < SHEETS && <div className={`curl curl-next${zone === 'next' && !drag ? ' on' : ''}`} aria-hidden style={{ opacity: drag || turning ? 0 : undefined }} />}
          {spread > 0 && <div className={`curl curl-prev${zone === 'prev' && !drag ? ' on' : ''}`} aria-hidden style={{ opacity: drag || turning ? 0 : undefined }} />}
        </div>
      </div>
    </div>
  );
}
