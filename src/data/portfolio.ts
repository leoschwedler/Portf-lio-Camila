// Todo o conteúdo do portfólio fica aqui. Para trocar um texto ou uma imagem,
// edite este arquivo — os componentes só desenham o que está nesta lista.

const img = (name: string) => `/img/${name}`;

export const person = {
  name: 'Camila Linzmayer Rucker',
  short: 'Camila Rucker',
  course: 'Arquitetura e Urbanismo · PUCPR · 8º período',
  email: 'camirucker@gmail.com',
  phoneLabel: '(41) 99196-0901',
  whatsapp: 'https://wa.me/5541991960901?text=' +
    encodeURIComponent('Olá, Camila! Vi seu portfólio de arquitetura e gostaria de conversar.'),
  mailto: 'mailto:camirucker@gmail.com?subject=' + encodeURIComponent('Contato pelo portfólio'),
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=camirucker@gmail.com&su=' + encodeURIComponent('Contato pelo portfólio'),
  pdf: { href: '/Portfolio-Camila-Rucker.pdf', file: 'Portfolio-Camila-Rucker.pdf', size: '2,2 MB' },
};

export const about = {
  text:
    'Estudante de Arquitetura e Urbanismo na PUCPR, atualmente no 8º período. Atuo na criação e no desenvolvimento ' +
    'de projetos arquitetônicos e de design de interiores corporativos e residenciais. Na faculdade, projetei edificações ' +
    'de pequeno, médio e grande porte e interiores para bares, restaurantes, lojas e residências.',
  quote: 'Tenho facilidade e interesse em aprender coisas novas e em buscar conhecimento em áreas diversas.',
  facts: [
    { label: 'Formação', value: 'PUCPR — Arquitetura e Urbanismo, 8º período' },
    { label: 'Intercâmbio', value: "Itália — projeto em Gradisca d'Isonzo" },
    { label: 'Atuação', value: 'Arquitetura e design de interiores' },
  ],
  skills: [
    { name: 'AutoCAD', level: 5 },
    { name: 'SketchUp', level: 4 },
    { name: 'Twinmotion', level: 4 },
    { name: 'Photoshop', level: 3 },
    { name: 'Archicad', level: 2 },
  ],
  experience: [
    'Projetos arquitetônicos', 'Interiores corporativos', 'Interiores residenciais',
    'Bares e restaurantes', 'Lojas', 'Pequeno, médio e grande porte',
  ],
};

export type Img = { src: string; alt: string; caption?: string };

export type Media =
  | { type: 'stack'; main: Img; pair: [Img, Img] }
  | { type: 'pair'; items: [Img, Img]; contain?: [boolean, boolean] }
  | { type: 'plan'; plan: Img; title: string; text: string; palette?: string[] }
  | { type: 'single'; image: Img }
  | { type: 'placeholders'; items: [string, string] };

export interface Project {
  id: string;
  n: string;
  title: string; // use \n para quebrar a linha
  kind: string;
  titleSize?: number;
  subtitle?: string;
  meta?: [string, string][];
  quoteTop?: string;
  text?: string;
  partido?: string[];
  quote?: string;
  placeholders?: [string, string][]; // [rótulo, dica]
  media?: Media;
}

export const projects: Record<string, Project> = {
  oasis: {
    id: 'oasis', n: '01', title: 'Edifício Oásis', kind: 'Projeto arquitetônico · 6º período',
    meta: [['Parceria', 'Giovana Valasky'], ['Conceito', 'Permeabilidade']],
    text:
      'Ao mesmo tempo que diz respeito à permeabilidade do solo, o conceito representa a interação do edifício com a cidade. ' +
      'A vegetação em áreas comuns e privativas é a principal diretriz: traz vida ao edifício, melhora a qualidade do ar e ' +
      'promove um microclima favorável. O afastamento entre os apartamentos garante mais luz natural e boa ventilação.',
    partido: ['Cobogós', 'Vegetação', 'Pergolado', 'Floreiras', 'Grandes aberturas', 'Espécies nativas'],
    quote: 'Um ambiente que estimula a convivência, o bem-estar e a sustentabilidade.',
  },
  spaghetto: {
    id: 'spaghetto', n: '02', title: 'Restaurante\nSpaghetto', kind: 'Interiores · eletiva, 6º período',
    meta: [['Local', 'Shopping Pátio Batel'], ['Parceria', 'João Henrique Hoffelder de Lima']],
    text:
      'Inaugurado em 1988, o Spaghetto é uma típica cantina italiana. O desafio foi projetar o salão do restaurante em ' +
      'um espaço do shopping, trazendo a identidade visual do antigo restaurante.',
    media: {
      type: 'plan',
      plan: { src: img('spaghetto-planta.jpg'), alt: 'Planta de layout do restaurante', caption: 'Planta de layout' },
      title: 'Conceito — Tradições',
      text:
        'Uma experiência nostálgica e autêntica, que conecta o cliente às raízes e ao charme da Toscana. Paredes internas ' +
        'dividindo os ambientes, a rua simulada com toldo, as mesas externas e o pergolado trazem os traços dos casarões toscanos.',
    },
  },
  granado: {
    id: 'granado', n: '03', title: 'Loja efêmera\nGranado', kind: 'Interiores · eletiva, 7º período',
    meta: [['Local', 'Orto Botanico di Brera, Milão'], ['Formato', 'Pop-up store']],
    text:
      'O desafio foi projetar uma pop-up store em Milão, a cidade global do design. A loja efêmera vende uma experiência ' +
      'aos consumidores e fica aberta só por algumas semanas, para promover a marca. Foi pensada como um pequeno jardim ' +
      'botânico, inspirada nas antigas estufas de vidro do século XIX, e implantada no Orto Botanico di Brera.',
    media: {
      type: 'plan',
      plan: { src: img('granado-planta.jpg'), alt: 'Planta da pop-up store em forma de hexágono, com piso de hexágonos', caption: 'Planta de implantação' },
      title: 'Conceito — Imersão sensorial',
      text:
        'Dentro da estufa, os aromas do Kit Granado Vintage — Coleção Perfumes Tropicais se misturam ao jardim, onde as ' +
        'plantas remetem aos cítricos das fragrâncias. Cinco sabores exclusivos de sorvete, inspirados nas notas olfativas ' +
        'dos perfumes, ligam fragrância e sabor.',
      palette: ['#fb3336', '#e34a2f', '#9f3430', '#f79975', '#e56a57'],
    },
  },
  hotel: {
    id: 'hotel', n: '04', title: 'Hotel', kind: 'Projeto arquitetônico · 7º período',
    subtitle: 'A linha do horizonte',
    text:
      'Um hotel conceito inspirado na linha do horizonte refletida nas águas calmas da represa — um lugar onde céu, terra ' +
      'e água se encontram em harmonia. Cada espaço valoriza essa linha simbólica: literal, com vistas desobstruídas e ' +
      'panorâmicas, ou metafórica, como um convite a contemplar novos começos, pausas e perspectivas.',
    media: {
      type: 'stack',
      main: { src: img('hotel-gramado.jpg'), alt: 'Hotel visto do gramado, com a represa ao fundo' },
      pair: [
        { src: img('hotel-pergolado.jpg'), alt: 'Bloco de apartamentos com pergolado' },
        { src: img('hotel-aerea.jpg'), alt: 'Vista aérea ao entardecer' },
      ],
    },
  },
  hidratei: {
    id: 'hidratei', n: '05', title: 'Loja Hidratei', kind: 'Interiores · eletiva, 7º período',
    text:
      'O desafio foi propor, no Shopping Pátio Batel, uma loja física para uma marca nacional que só vende online. ' +
      'A Hidratei, de produtos para cabelo, tem uma estética minimalista, simplificada e prática, assim como seus produtos. ' +
      'O conceito parte das formas simples das embalagens; o partido é um layout de módulos que se encaixam e levam a ' +
      'identidade da marca para dentro da loja.',
    media: {
      type: 'stack',
      main: { src: img('hidratei-loja.jpg'), alt: 'Fachada e interior da loja Hidratei' },
      pair: [
        { src: img('hidratei-prateleiras.jpg'), alt: 'Prateleiras e balcões' },
        { src: img('hidratei-balcoes.jpg'), alt: 'Balcões em forma de onda' },
      ],
    },
  },
  'base-militar': {
    id: 'base-militar', n: '06', title: 'Revitalização de uma antiga base militar italiana', titleSize: 42,
    kind: 'Projeto arquitetônico · intercâmbio',
    quoteTop: '“Um espaço dentro do espaço”: um novo mundo dentro do quartel.',
    text:
      "Na comune histórica de Gradisca d'Isonzo, o projeto parte da arquitetura preexistente e cria um centro de habitação " +
      'coletiva para estudantes, idosos e famílias. Os novos edifícios formam uma barreira que delimita e, ao mesmo tempo, ' +
      'conecta; paisagens verdes diferenciam os espaços externos e internos.',
    media: {
      type: 'pair',
      items: [
        { src: img('base-aerea.jpg'), alt: 'Vista aérea do conjunto', caption: 'Vista aérea' },
        { src: img('base-implantacao.jpg'), alt: 'Implantação geral', caption: 'Implantação' },
      ],
      contain: [false, true],
    },
  },
  apartamento: {
    id: 'apartamento', n: '07', title: 'Apartamento\nhumanizado', kind: 'Layout · eletiva, 8º período',
    text:
      'Layout para uma família de quatro pessoas, com quatro suítes — uma delas com closet. Para uma rotina intensa e ' +
      'agendas sempre cheias, o apartamento prioriza o aconchego aliado à funcionalidade: um refúgio acolhedor que contrasta ' +
      'com o ritmo acelerado do dia a dia. A área íntima, setor mais usado pela família, ganha mais espaço.',
    media: {
      type: 'single',
      image: { src: img('apto-planta.jpg'), alt: 'Planta humanizada do apartamento', caption: 'Planta humanizada · setores social, íntimo e serviço' },
    },
  },
};

// ---------- As 26 páginas, na mesma ordem do PDF ----------
// Página par (índice ímpar) = verso de uma folha (lado esquerdo do livro aberto).
// Página ímpar (índice par) = frente de uma folha (lado direito).

export type Page =
  | { kind: 'cover' }
  | { kind: 'photo'; image: Img; position?: string; chip?: string }
  | { kind: 'about'; head: string }
  | { kind: 'skills'; head: string }
  | { kind: 'contents'; head: string }
  | { kind: 'project'; head: string; project: string }
  | { kind: 'drawings'; head: string; title: string; items: (Img & { height: number })[] }
  | { kind: 'gallery'; head: string; title: string; thumbs: Img[]; wide: Img }
  | { kind: 'mosaic'; top: Img; rows: [Img, Img][] }
  | { kind: 'duo'; items: [Img, Img]; chip?: string }
  | { kind: 'placeholder'; head: string; label: string; hint: string }
  | { kind: 'endpaper' }
  | { kind: 'back' };

const ME = 'Camila Rucker';

export const pages: Page[] = [
  { kind: 'cover' },
  { kind: 'photo', image: { src: img('camila.jpg'), alt: 'Camila em frente a um anfiteatro romano' }, position: '40% center', chip: person.name },
  { kind: 'about', head: 'Sobre' },
  { kind: 'skills', head: ME },
  { kind: 'contents', head: 'Sumário' },
  // 01 Oásis
  { kind: 'photo', image: { src: img('oasis-fachada.jpg'), alt: 'Fachada do Edifício Oásis com floreiras e vegetação' }, position: '62% center', chip: 'Edifício Oásis · fachada' },
  { kind: 'project', head: '01 · Edifício Oásis', project: 'oasis' },
  {
    kind: 'drawings', head: ME, title: 'Desenhos técnicos', items: [
      { src: img('oasis-planta.jpg'), alt: 'Planta do térreo do Edifício Oásis', caption: 'Planta térreo · escala 1:250', height: 290 },
      { src: img('oasis-corte.jpg'), alt: 'Corte A do Edifício Oásis', caption: 'Corte A · escala 1:250', height: 196 },
    ],
  },
  {
    kind: 'gallery', head: '01 · Edifício Oásis', title: 'Áreas comuns',
    thumbs: [
      { src: img('oasis-salao.jpg'), alt: 'Salão de festas' },
      { src: img('oasis-gourmet.jpg'), alt: 'Área gourmet' },
      { src: img('oasis-externa.jpg'), alt: 'Área externa' },
      { src: img('oasis-academia.jpg'), alt: 'Academia' },
    ],
    wide: { src: img('oasis-esquina.jpg'), alt: 'Vista da esquina com as floreiras', caption: 'Vista da esquina' },
  },
  // 02 Spaghetto
  {
    kind: 'mosaic',
    top: { src: img('spaghetto-rua.jpg'), alt: 'Simulação de rua com toldo e floreiras' },
    rows: [
      [{ src: img('spaghetto-salao.jpg'), alt: 'Salão com arcos e mesas' }, { src: img('spaghetto-bar.jpg'), alt: 'Bar com parede de pedra' }],
      [{ src: img('spaghetto-varanda.jpg'), alt: 'Varanda com vista da cidade' }, { src: img('spaghetto-pergolado.jpg'), alt: 'Área externa com pergolado' }],
    ],
  },
  { kind: 'project', head: '02 · Restaurante Spaghetto', project: 'spaghetto' },
  // 03 Granado
  {
    kind: 'duo', chip: 'Orto Botanico di Brera · Milão',
    items: [
      { src: img('granado-interior.jpg'), alt: 'Interior da estufa de vidro, com mesas, plantas e piso vermelho' },
      { src: img('granado-exterior.jpg'), alt: 'Estufa da Granado no jardim, com carrinho de sorvete em primeiro plano' },
    ],
  },
  { kind: 'project', head: '03 · Loja efêmera Granado', project: 'granado' },
  // 04 Hotel (duas duplas, como as páginas 7 e 8 do PDF)
  { kind: 'drawings', head: ME, title: 'Implantação', items: [{ src: img('hotel-implantacao.jpg'), alt: 'Implantação do hotel no terreno junto à represa', caption: 'Implantação junto à represa', height: 512 }] },
  { kind: 'project', head: '04 · Hotel', project: 'hotel' },
  {
    kind: 'drawings', head: ME, title: 'Plantas e cortes', items: [
      { src: img('hotel-plantas.jpg'), alt: 'Planta do térreo e planta do pavimento tipo do hotel', caption: 'Planta do térreo · planta do pavimento tipo', height: 328 },
      { src: img('hotel-cortes.jpg'), alt: 'Cortes longitudinal e transversal do hotel', caption: 'Cortes longitudinal e transversal', height: 147 },
    ],
  },
  {
    kind: 'drawings', head: '04 · Hotel', title: 'Quarto e detalhamento', items: [
      { src: img('hotel-quarto.jpg'), alt: 'Quarto do hotel com bancada em madeira e duas camas', caption: 'Quarto', height: 248 },
      { src: img('hotel-detalhamento.jpg'), alt: 'Corte de detalhamento com laje em madeira engenheirada CLT e escada', caption: 'Corte de detalhamento · laje em madeira engenheirada (CLT)', height: 262 },
    ],
  },
  // 05 Hidratei
  { kind: 'drawings', head: ME, title: 'Planta de layout', items: [{ src: img('hidratei-planta.jpg'), alt: 'Planta de layout da loja Hidratei', caption: 'Planta de layout · escala 1:50', height: 512 }] },
  { kind: 'project', head: '05 · Loja Hidratei', project: 'hidratei' },
  // 06 Base militar
  { kind: 'photo', image: { src: img('base-praca.jpg'), alt: 'Praça de acesso da base revitalizada' }, chip: 'Praça de acesso' },
  { kind: 'project', head: '06 · Base militar italiana', project: 'base-militar' },
  // 07 Apartamento
  { kind: 'photo', image: { src: img('apto-moodboard.jpg'), alt: 'Moodboard com sofá azul, poltrona laranja e luminária' } },
  { kind: 'project', head: '07 · Apartamento humanizado', project: 'apartamento' },
  // Fim
  { kind: 'endpaper' },
  { kind: 'endpaper' },
  { kind: 'back' },
];

export const SHEETS = pages.length / 2; // 13 folhas
export const SPREADS = SHEETS + 1; // estados: 0 = capa … 13 = contracapa

/** Estado do livro (dupla aberta) em que a página de índice `i` aparece. */
export const spreadOf = (i: number) => (i % 2 === 1 ? (i + 1) / 2 : i / 2);

/** Rótulo de cada estado do livro, para a barra de navegação. */
export const spreadLabels: string[] = [
  'Capa', 'Sobre mim', 'Softwares e sumário', '01 · Edifício Oásis', '01 · Edifício Oásis — desenhos',
  '02 · Restaurante Spaghetto', '03 · Loja efêmera Granado', '04 · Hotel', '04 · Hotel — desenhos', '05 · Loja Hidratei',
  '06 · Base militar italiana', '07 · Apartamento humanizado', 'Final', 'Contracapa',
];

/** Sumário: primeira página de cada projeto. */
// Cada projeto abre numa página dupla: imagem à esquerda + texto (página 'project') à direita.
export const contents = (['oasis', 'spaghetto', 'granado', 'hotel', 'hidratei', 'base-militar', 'apartamento'] as const).map((id) => {
  const textPage = pages.findIndex((p) => p.kind === 'project' && p.project === id);
  const first = textPage - 1; // página da esquerda da mesma dupla
  const p = projects[id];
  const title = id === 'base-militar' ? 'Base militar italiana' : p.title.replace('\n', ' ');
  return { id, n: p.n, title, kind: p.kind, folio: first + 1, spread: spreadOf(textPage) };
});

/** Âncoras da URL (#oasis, #contato…) → estado do livro. */
export const anchors: Record<string, number> = {
  capa: 0, sobre: 1, sumario: 2, 
  ...Object.fromEntries(contents.map((c) => [c.id, c.spread])),
};
