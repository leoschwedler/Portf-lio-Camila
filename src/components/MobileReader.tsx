import { useRef } from 'react';
import { pages, person } from '../data/portfolio';
import { useSize } from '../hooks/useMedia';
import { DownloadButton } from './Chrome';
import { PageContent } from './PageContent';

/** Telas pequenas: as páginas em sequência, uma por vez, em rolagem vertical. */
export function MobileReader() {
  const listRef = useRef<HTMLDivElement>(null);
  const { width } = useSize(listRef);
  const scale = width / 600; // largura útil da lista (já sem o padding) ÷ largura da página

  const goTo = (spread: number) => {
    // no celular, "ir para a dupla" = rolar até a página da direita daquela dupla
    const el = document.getElementById(`pagina-${Math.min(pages.length - 1, spread * 2)}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mobile">
      <div className="mobile-bar">
        <span className="brand">{person.short}</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <DownloadButton compact />
          <a className="pill pill-dark" href={person.whatsapp} target="_blank" rel="noopener">Contato</a>
        </div>
      </div>
      <div ref={listRef} className="mobile-pages">
        {pages.map((_, i) => (
          <section key={i} id={`pagina-${i}`} className="mobile-page" aria-label={`Página ${i + 1}`}>
            <div className="face-inner" style={{ transform: `scale(${scale})` }}>
              <PageContent index={i} nav={{ goTo }} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
