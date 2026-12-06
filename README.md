# Portfólio — Camila Linzmayer Rucker

Livro digital 3D (React + Vite + TypeScript) com os 7 projetos do portfólio de Arquitetura e Urbanismo.

## Rodar no computador

Precisa do Node 20.19+ ou 22.12+.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

Para gerar a versão final do site: `npm run build` (o resultado fica em `dist/`).

## Onde mexer

| O quê | Onde |
| --- | --- |
| Textos, projetos, contato, ordem das páginas | `src/data/portfolio.ts` |
| Imagens | `public/img/` (mesmos nomes de arquivo) |
| PDF para download | `public/Portfolio-Camila-Rucker.pdf` (e o tamanho em `person.pdf.size`) |
| Cores e fontes | topo de `src/styles.css` |
| Animação do livro | `src/components/Book.tsx` |
| Layout de cada tipo de página | `src/components/PageContent.tsx` |

## Pendências

- **Imagens em alta resolução:** as atuais foram recortadas de prints e ficam borradas. Página inteira: 1200 × 1380 px; imagens menores: o dobro do tamanho em que aparecem.
- **Loja efêmera Granado (p. 12–13):** está com espaços reservados. Faltam render, planta e o texto do conceito.
- **PDF:** o arquivo atual é provisório (as pranchas antigas). Troque pela exportação final.

## Como funciona

- O livro tem 12 folhas (24 páginas). O estado `spread` vai de 0 (capa) a 12 (contracapa); a folha `i` está virada quando `i < spread`.
- Cada folha usa `translateZ(z) rotateY(0 | -180deg)`, com `transform-style: preserve-3d` e `backface-visibility: hidden` nas faces.
- Setas do teclado folheiam; Home/End vão à capa e à contracapa.
- A URL acompanha a página: `#oasis`, `#spaghetto`, `#granado`, `#hotel`, `#hidratei`, `#base-militar`, `#apartamento`, `#sobre`, `#sumario`, `#contato`.
- Telas com menos de 900 px mostram as páginas em sequência, uma embaixo da outra.
- Com "reduzir movimento" ativado no sistema, as animações e a inclinação são desligadas.

## Publicar

Vercel ou Netlify: importe a pasta/repositório, comando de build `npm run build`, pasta de saída `dist`.
