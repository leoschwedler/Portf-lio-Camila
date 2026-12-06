import { SPREADS, spreadLabels, person } from '../data/portfolio';
import { ArrowLeft, ArrowRight, Download, Mail } from './Icons';

export function DownloadButton({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`dl${compact ? ' compact' : ''}`} href={person.pdf.href} download={person.pdf.file}>
      <span className="dl-ic"><Download size={18} /></span>
      <span className="dl-txt">Baixar portfólio{!compact && <small>PDF</small>}</span>
    </a>
  );
}

export function TopBar({ onContact }: { onContact: () => void }) {
  return (
    <header className="topbar">
      <span className="brand">{person.short}<small>Portfólio de Arquitetura</small></span>
      <div className="topbar-actions">
        <DownloadButton />
        <button className="dl dl-dark" onClick={onContact}>
          <span className="dl-ic"><Mail size={18} /></span>
          <span className="dl-txt">Entre em contato<small>WhatsApp e e-mail</small></span>
        </button>
      </div>
    </header>
  );
}

export function NavBar({ spread, goTo }: { spread: number; goTo: (s: number) => void }) {
  const last = SPREADS - 1;
  const label = spread === 0 || spread === last
    ? spreadLabels[spread]
    : `Páginas ${2 * spread}–${2 * spread + 1} · ${spreadLabels[spread]}`;
  return (
    <nav className="nav" aria-label="Navegação do portfólio">
      <button className="nav-btn" onClick={() => goTo(spread - 1)} disabled={spread === 0}><ArrowLeft />Anterior</button>
      <button className="nav-btn" onClick={() => goTo(2)}>Sumário</button>
      <div className="dots">
        {spreadLabels.map((l, p) => (
          <button key={l} className="dot" aria-label={`Ir para: ${l}`} aria-current={p === spread ? 'page' : undefined} onClick={() => goTo(p)}>
            <span style={{ width: p === spread ? 24 : 8, background: p === spread ? 'var(--accent)' : '#c9c2b8' }} />
          </button>
        ))}
      </div>
      <button className="nav-btn" onClick={() => goTo(spread + 1)} disabled={spread === last}>Próxima<ArrowRight /></button>
      <span className="nav-label" aria-live="polite">{label}</span>
    </nav>
  );
}
