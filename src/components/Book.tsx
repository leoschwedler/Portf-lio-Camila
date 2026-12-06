import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { SHEETS } from '../data/portfolio';
import { useReducedMotion, useSize } from '../hooks/useMedia';
import { ArrowLeft, ArrowRight } from './Icons';
import { PageContent } from './PageContent';

const PAGE_W = 600;
const PAGE_H = 690;
const FLIP = 'transform 0.95s cubic-bezier(0.45, 0.05, 0.25, 1)';
const STAGGER_MS = 90;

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

export function Book({ spread, from, turning, goTo }: Props) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const { width, height } = useSize(stageRef);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Escala o livro (base 1200 × 690) para caber no palco.
  const scale = width && height ? Math.min((width - 48) / (PAGE_W * 2), (height - 24) / (PAGE_H * 1.02), 1.25) : 1;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (Math.abs(x - tilt.x) + Math.abs(y - tilt.y) > 0.02) setTilt({ x, y });
  };

  const tx = spread === 0 ? -PAGE_W / 2 : spread === SHEETS ? PAGE_W / 2 : 0;
  const bookTransform = `translateX(${tx}px) rotateX(${(14 - tilt.y * 10).toFixed(2)}deg) rotateY(${(tilt.x * 16).toFixed(2)}deg)`;
  const lo = Math.min(from, spread);
  const hi = Math.max(from, spread);

  // Pré-carrega as imagens da próxima dupla.
  useEffect(() => {
    const next = document.querySelectorAll<HTMLImageElement>(`[data-sheet="${spread}"] img, [data-sheet="${spread + 1}"] img`);
    next.forEach((img) => { img.loading = 'eager'; });
  }, [spread]);

  return (
    <div ref={stageRef} className="stage" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="book-scale" style={{ transform: `scale(${scale})` }}>
        <div className="book" style={{ transform: bookTransform }}>
          <div className="book-shadow" aria-hidden style={{ left: spread === 0 ? PAGE_W : 0, width: spread === 0 || spread === SHEETS ? PAGE_W : PAGE_W * 2 }} />
          <div className="page-stack" aria-hidden style={{ left: 0, boxShadow: stack(spread, -1), opacity: spread > 0 ? 1 : 0 }} />
          <div className="page-stack" aria-hidden style={{ left: PAGE_W, boxShadow: stack(SHEETS - spread, 1), opacity: spread < SHEETS ? 1 : 0 }} />

          {Array.from({ length: SHEETS }, (_, i) => {
            const flipped = i < spread;
            const z = flipped ? i + 1 : SHEETS - i;
            const moving = i >= lo && i < hi;
            const delay = moving ? (spread > from ? i - lo : hi - 1 - i) * STAGGER_MS : 0;
            return (
              <div
                key={i}
                data-sheet={i}
                className="sheet"
                style={{ transform: `translateZ(${z}px) rotateY(${flipped ? -180 : 0}deg)`, transition: reduced ? 'none' : `${FLIP} ${delay}ms` }}
              >
                {(['front', 'back'] as const).map((side) => {
                  const index = 2 * i + (side === 'back' ? 1 : 0);
                  // só as duas faces da dupla aberta recebem foco e cliques do teclado
                  const shown = side === 'front' ? !flipped && i === spread : flipped && i === spread - 1;
                  return (
                    <div key={side} className={`face ${side}`} aria-hidden={!shown} inert={!shown}>
                      <PageContent index={index} nav={{ goTo }} />
                      {index > 0 && index < SHEETS * 2 - 1 && <div className="gutter" aria-hidden />}
                      <div className="shade" aria-hidden style={{ opacity: turning && moving ? 0.16 : 0 }} />
                      <button
                        className="turn"
                        aria-label={side === 'front' ? 'Próxima página' : 'Página anterior'}
                        onClick={() => goTo(side === 'front' ? spread + 1 : spread - 1)}
                      >
                        {side === 'front' ? <ArrowRight /> : <ArrowLeft />}
                      </button>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
