type P = { size?: number };

const base = (size: number) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
});

export const ArrowRight = ({ size = 18 }: P) => <svg {...base(size)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const ArrowLeft = ({ size = 18 }: P) => <svg {...base(size)}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
export const Download = ({ size = 18 }: P) => <svg {...base(size)}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>;
export const Chat = ({ size = 22 }: P) => <svg {...base(size)}><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" /></svg>;
export const Mail = ({ size = 22 }: P) => <svg {...base(size)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
export const Copy = ({ size = 16 }: P) => <svg {...base(size)}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>;
export const External = ({ size = 18 }: P) => <svg {...base(size)}><path d="M7 17 17 7M9 7h8v8" /></svg>;

export const WhatsApp = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

/** Envelope de carta, branco com aba terracota. */
export const MailBig = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <rect x="2.5" y="5" width="19" height="14" rx="3" fill="#fff" />
    <path d="M3.4 8.6 12 14.2l8.6-5.6" fill="none" stroke="#c4561f" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3.6 17.6 9.4 12M20.4 17.6 14.6 12" fill="none" stroke="#e3ddd4" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

/** Documento com selo PDF. */
export const PdfIcon = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path d="M6 2h8.5L20 7.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" />
    <path d="M14.5 2v4a1.5 1.5 0 0 0 1.5 1.5h4" fill="#d9d9d9" />
    <rect x="2" y="11.5" width="14" height="7" rx="1.6" fill="#e5342b" />
    <text x="9" y="16.8" textAnchor="middle" fontFamily="Jost, system-ui, sans-serif" fontWeight="700" fontSize="5.2" fill="#fff">PDF</text>
    <path d="M7 20.5h10" stroke="#c9c9c9" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
