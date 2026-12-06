import { useEffect, useState, type PointerEvent, type ReactNode } from 'react';
import { person } from '../data/portfolio';
import { ArrowLeft, Download, External, MailBig, PdfIcon, WhatsApp } from './Icons';

type Item = { tone: 'wa' | 'mail' | 'pdf'; href: string; icon: ReactNode; title: string; value: string; external?: boolean; download?: string; rot: number; z: number };

const ITEMS: Item[] = [
  { tone: 'wa', href: person.whatsapp, icon: <WhatsApp size={64} />, title: 'WhatsApp', value: person.phoneLabel, external: true, rot: 9, z: 0 },
  { tone: 'mail', href: person.gmail, icon: <MailBig size={72} />, title: 'E-mail', value: person.email, external: true, rot: 0, z: 50 },
  { tone: 'pdf', href: person.pdf.href, icon: <PdfIcon size={68} />, title: 'Portfólio', value: 'Baixar em PDF', download: person.pdf.file, rot: -9, z: 0 },
];

export function ContactScene({ onClose }: { onClose: () => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <div className="scene" onPointerMove={onMove} onPointerLeave={() => setTilt({ x: 0, y: 0 })} role="dialog" aria-label="Contato">
      <button className="scene-back" onClick={onClose}><ArrowLeft />Voltar ao portfólio</button>
      <div className="scene-head">
        <h2>Vamos conversar</h2>
        <p>Escolha como prefere falar com a {person.short.split(' ')[0]}.</p>
      </div>
      <div className="scene-stage">
        <div className="scene-rig" style={{ transform: `rotateX(${(-tilt.y * 14).toFixed(2)}deg) rotateY(${(tilt.x * 20).toFixed(2)}deg)` }}>
          {ITEMS.map((it, n) => (
            <a
              key={it.tone}
              className={`c-card c-${it.tone}`}
              href={it.href}
              style={{ ['--rot' as string]: `${it.rot}deg`, ['--z' as string]: `${it.z}px`, animationDelay: `${n * -1.6}s` }}
              {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(it.download ? { download: it.download } : {})}
            >
              <span className="c-go">{it.download ? <Download size={20} /> : <External size={20} />}</span>
              <span className="c-ic">{it.icon}</span>
              <span className="c-t">{it.title}</span>
              <span className="c-v">{it.value}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
