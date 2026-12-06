import { useState, type ReactNode } from 'react';
import { about, contents, pages, person, projects, type Img, type Page, type Project } from '../data/portfolio';
import { Chat, Copy, Download, External, Mail } from './Icons';

type Nav = { goTo: (spread: number) => void };

/** Cabeçalho corrente: fólio na borda externa da página. */
function RunningHead({ index, text }: { index: number; text: string }) {
  const folio = String(index + 1).padStart(2, '0');
  const left = index % 2 === 1; // verso = página da esquerda
  return (
    <div className="rh">
      {left ? <><span>{folio}</span><span>{text}</span></> : <><span>{text}</span><span>{folio}</span></>}
    </div>
  );
}

const Quote = ({ children, size = 22, mt = 22 }: { children: ReactNode; size?: number; mt?: number }) => (
  <div className="quote" style={{ marginTop: mt }}><p style={{ fontSize: size }}>{children}</p></div>
);

const Pills = ({ items }: { items: string[] }) => (
  <div className="pills">{items.map((t) => <span key={t}>{t}</span>)}</div>
);

const Picture = ({ image, height, contain, position }: { image: Img; height: number; contain?: boolean; position?: string }) => (
  <img src={image.src} alt={image.alt} loading="lazy" className={contain ? 'contain' : 'fit'} style={{ height, objectPosition: position }} />
);

const Placeholder = ({ label, hint, height }: { label: string; hint?: string; height: number }) => (
  <div className="ph" style={{ height }}><span className="ov gray">{label}</span>{hint && <small>{hint}</small>}</div>
);

function ProjectText({ p }: { p: Project }) {
  const m = p.media;
  return (
    <div className="body">
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <span className="num">{p.n}</span><span className="ov gray">{p.kind}</span>
      </div>
      <h2 className="h-lg" style={{ marginTop: 4, fontSize: p.titleSize }}>{p.title}</h2>
      {p.subtitle && <span style={{ marginTop: 4, fontFamily: 'var(--display)', fontSize: 26, color: 'var(--accent-text)' }}>{p.subtitle}</span>}
      {p.meta && (
        <div className="meta">
          {p.meta.map(([k, v]) => <div key={k}><span>{k}</span><span>{v}</span></div>)}
        </div>
      )}
      {p.quoteTop && <Quote mt={18}>{p.quoteTop}</Quote>}
      {p.text && <p className="p" style={{ marginTop: p.meta ? 18 : 16 }}>{p.text}</p>}
      {p.partido && <><span className="ov" style={{ marginTop: 18 }}>Partido</span><Pills items={p.partido} /></>}
      {p.quote && <Quote mt={24}>{p.quote}</Quote>}
      {p.placeholders?.map(([label, hint], i) => (
        <div key={label} style={{ marginTop: i === 0 ? 18 : 12 }}><Placeholder label={label} hint={hint} height={i === 0 ? 96 : 54} /></div>
      ))}

      {m?.type === 'stack' && (
        <div style={{ marginTop: 'auto' }}>
          <Picture image={m.main} height={176} />
          <div className="grid2" style={{ marginTop: 10, gap: 10 }}>
            <Picture image={m.pair[0]} height={104} />
            <Picture image={m.pair[1]} height={104} />
          </div>
        </div>
      )}
      {m?.type === 'pair' && (
        <div className="grid2" style={{ marginTop: 'auto', gap: 12 }}>
          {m.items.map((it, i) => (
            <figure key={it.src} style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <Picture image={it} height={140} contain={m.contain?.[i]} />
              <figcaption style={{ fontSize: 11, color: 'var(--gray)' }}>{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {m?.type === 'plan' && (
        <div style={{ marginTop: 'auto', display: 'flex', gap: 18, alignItems: 'flex-end' }}>
          <figure style={{ margin: 0, width: 180, flex: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Picture image={m.plan} height={200} contain />
            <figcaption style={{ fontSize: 11, color: 'var(--gray)' }}>{m.plan.caption}</figcaption>
          </figure>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span className="ov">{m.title}</span>
            <p className="p" style={{ marginTop: 6, fontSize: 13.5, lineHeight: 1.6 }}>{m.text}</p>
          </div>
        </div>
      )}
      {m?.type === 'single' && (
        <>
          <div style={{ marginTop: 'auto' }}><Picture image={m.image} height={244} contain /></div>
          <span className="cap">{m.image.caption}</span>
        </>
      )}
      {m?.type === 'placeholders' && (
        <div className="grid2" style={{ marginTop: 'auto', gap: 14 }}>
          <Placeholder label={m.items[0]} height={150} />
          <Placeholder label={m.items[1]} height={150} />
        </div>
      )}
    </div>
  );
}

function CopyEmail() {
  const [state, setState] = useState<'' | 'ok' | 'err'>('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setState('ok'); } catch { setState('err'); }
    window.setTimeout(() => setState(''), 2400);
  };
  const label = state === 'ok' ? 'E-mail copiado' : state === 'err' ? 'Não foi possível copiar — selecione o endereço acima' : 'Copiar e-mail';
  return (
    <button onClick={copy} aria-live="polite" style={{ alignSelf: 'flex-start', marginTop: 8, height: 44, padding: 0, border: 0, background: 'transparent', color: 'var(--accent-text)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
      <Copy /><span>{label}</span>
    </button>
  );
}

function Cta({ href, icon, label, value, external, download }: { href: string; icon: ReactNode; label: string; value: string; external?: boolean; download?: string }) {
  return (
    <a className="cta" href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})} {...(download ? { download } : {})}>
      {icon}
      <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span className="cta-l ov gray" style={{ fontSize: 9.5 }}>{label}</span>
        <span style={{ fontSize: 18 }}>{value}</span>
      </span>
      {download ? <Download /> : <External />}
    </a>
  );
}

/** Conteúdo de uma página (600 × 690). Usado no livro 3D e no leitor do celular. */
export function PageContent({ index, nav }: { index: number; nav: Nav }) {
  const page: Page = pages[index];
  const head = 'head' in page ? <RunningHead index={index} text={page.head} /> : null;

  switch (page.kind) {
    case 'cover':
      return (
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
          <img src="/img/padrao.jpg" alt="Padrão gráfico laranja" style={{ width: 120, height: 690, objectFit: 'cover' }} />
          <div style={{ flex: 1, padding: '46px 44px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div className="ov" style={{ display: 'flex', justifyContent: 'space-between', color: '#555' }}><span>Portfólio</span><span>2026</span></div>
            <div>
              <h1 className="h-xl">Portfólio de<br />Arquitetura</h1>
              <div style={{ marginTop: 24, width: 56, height: 2, background: 'var(--accent)' }} />
              <p style={{ margin: '20px 0 0', fontSize: 20, color: 'var(--ink)' }}>{person.name}</p>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: '#555' }}>{person.course}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 12, color: '#555' }}>
              <span>7 projetos selecionados</span>
              <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', lineHeight: 1.6 }}>
                <a className="lnk" href={person.mailto}>{person.email}</a>
                <a className="lnk" href={person.whatsapp} target="_blank" rel="noopener">WhatsApp {person.phoneLabel}</a>
              </span>
            </div>
          </div>
        </div>
      );

    case 'photo':
      return (
        <>
          <img className="full" src={page.image.src} alt={page.image.alt} style={{ objectPosition: page.position ?? 'center' }} />
          {page.chip && <span className="chip">{page.chip}</span>}
        </>
      );

    case 'about':
      return (
        <>{head}
          <div className="body">
            <span className="ov">Apresentação</span>
            <h2 className="h-xl" style={{ marginTop: 10 }}>Sobre mim</h2>
            <p className="p" style={{ marginTop: 22, fontSize: 14.5, lineHeight: 1.7 }}>{about.text}</p>
            <Quote size={25} mt={26}>{about.quote}</Quote>
            <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
              {about.facts.map((f) => (
                <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span className="ov gray" style={{ fontSize: 9.5 }}>{f.label}</span>
                  <span style={{ fontSize: 13.5, color: 'var(--ink)' }}>{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      );

    case 'skills':
      return (
        <>{head}
          <div className="body">
            <span className="ov">Ferramentas</span>
            <h2 className="h-xl" style={{ marginTop: 10, fontSize: 52 }}>Softwares</h2>
            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column' }}>
              {about.skills.map((s) => (
                <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderTop: '1px solid var(--line)' }}>
                  <span style={{ flex: 1, fontSize: 16, color: 'var(--ink)' }}>{s.name}</span>
                  <span style={{ display: 'flex', gap: 7 }} aria-label={`${s.level} de 5`}>
                    {[1, 2, 3, 4, 5].map((k) => (
                      <span key={k} style={{ width: 11, height: 11, borderRadius: '50%', border: '1px solid #1a1a1a', background: k <= s.level ? '#1a1a1a' : 'transparent' }} />
                    ))}
                  </span>
                  <span style={{ width: 52, textAlign: 'right', fontSize: 12, color: 'var(--gray)' }}>{s.level} de 5</span>
                </div>
              ))}
            </div>
            <span className="ov" style={{ marginTop: 34 }}>Experiência em projeto</span>
            <Pills items={about.experience} />
          </div>
        </>
      );

    case 'contents':
      return (
        <>{head}
          <div className="body">
            <h2 className="h-xl">Sumário</h2>
            <span className="ov gray" style={{ marginTop: 10, marginBottom: 18 }}>7 projetos · toque para abrir</span>
            {contents.map((c) => (
              <button key={c.id} className="toc" onClick={() => nav.goTo(c.spread)}>
                <span style={{ fontFamily: 'var(--display)', fontSize: 26, color: 'var(--accent)' }}>{c.n}</span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="toc-t" style={{ fontSize: 16.5 }}>{c.title}</span>
                  <span style={{ fontSize: 12, color: 'var(--gray)' }}>{c.kind}</span>
                </span>
                <span style={{ fontSize: 12, color: 'var(--gray)' }}>p. {String(c.folio).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </>
      );

    case 'project':
      return <>{head}<ProjectText p={projects[page.project]} /></>;

    case 'drawings':
      return (
        <>{head}
          <div className="body">
            <span className="ov">{page.title}</span>
            {page.items.map((it, i) => (
              <div key={it.src} style={{ display: 'flex', flexDirection: 'column', marginTop: i === 0 ? 10 : 14 }}>
                <Picture image={it} height={it.height} contain />
                <span className="cap">{it.caption}</span>
              </div>
            ))}
          </div>
        </>
      );

    case 'gallery':
      return (
        <>{head}
          <div className="body">
            <span className="ov">{page.title}</span>
            <div className="grid2" style={{ marginTop: 12, gap: 14 }}>
              {page.thumbs.map((t) => (
                <figure key={t.src} style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Picture image={t} height={150} />
                  <figcaption style={{ fontSize: 11, color: 'var(--gray)' }}>{t.alt}</figcaption>
                </figure>
              ))}
            </div>
            <div style={{ marginTop: 18 }}><Picture image={page.wide} height={150} position="center 35%" /></div>
            <span className="cap">{page.wide.caption}</span>
          </div>
        </>
      );

    case 'mosaic':
      return (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <img src={page.top.src} alt={page.top.alt} loading="lazy" style={{ width: '100%', height: 227, objectFit: 'cover' }} />
          {page.rows.map((row, r) => (
            <div key={r} style={{ display: 'flex', gap: 6, flex: r === page.rows.length - 1 ? 1 : 'none', height: r === page.rows.length - 1 ? undefined : 225 }}>
              {row.map((im) => <img key={im.src} src={im.src} alt={im.alt} loading="lazy" style={{ flex: 1, minWidth: 0, height: '100%', objectFit: 'cover' }} />)}
            </div>
          ))}
        </div>
      );

    case 'placeholder':
      return <>{head}<div className="body"><Placeholder label={page.label} hint={page.hint} height={560} /></div></>;

    case 'contact':
      return (
        <>{head}
          <div style={{ position: 'absolute', left: 48, right: 48, top: 62, display: 'flex', flexDirection: 'column' }}>
            <span className="ov">Contato</span>
            <h2 className="h-xl" style={{ marginTop: 10 }}>Entre em contato</h2>
            <p className="p" style={{ marginTop: 14, fontSize: 14.5, lineHeight: 1.6 }}>Fale comigo pelo WhatsApp ou por e-mail, ou baixe o portfólio em PDF.</p>
            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Cta href={person.whatsapp} icon={<Chat />} label="WhatsApp" value={person.phoneLabel} external />
              <Cta href={person.mailto} icon={<Mail />} label="E-mail" value={person.email} />
              <Cta href={person.pdf.href} icon={<Download size={22} />} label={`Portfólio em PDF · ${person.pdf.size}`} value="Baixar portfólio" download={person.pdf.file} />
            </div>
            <CopyEmail />
          </div>
          <img src="/img/padrao.jpg" alt="" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: 118, objectFit: 'cover' }} />
        </>
      );

    case 'endpaper':
      return <img className="full" src="/img/padrao.jpg" alt="Padrão gráfico laranja" />;

    case 'back':
      return (
        <>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <span style={{ fontFamily: 'var(--display)', fontSize: 36, color: 'var(--ink)' }}>{person.short}</span>
            <span style={{ width: 40, height: 2, background: 'var(--accent)' }} />
            <span className="ov" style={{ color: '#555' }}>Portfólio de Arquitetura · 2026</span>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', justifyContent: 'center', gap: 24, fontSize: 12 }}>
            <a className="lnk" href={person.mailto}>{person.email}</a>
            <a className="lnk" href={person.whatsapp} target="_blank" rel="noopener">WhatsApp {person.phoneLabel}</a>
            <a className="lnk" href={person.pdf.href} download={person.pdf.file}>Baixar PDF</a>
          </div>
        </>
      );
  }
}
