# Onde paramos (13/12/2026)

Este documento serve para retomar o site principal novo do Patrick em outra sessão.

## Situação

O **estúdio escuro** é a página principal (`index.html`). É uma visita ao estúdio do Patrick à noite, com 6 fotos em
tela cheia. As duas versões anteriores foram apagadas em 13/12, a pedido do Patrick:

- o mapa da cidade ("parece que seria para trânsito");
- a capa de revista ("fraco").

As duas continuam no histórico do git, nos commits `825c37a` (mapa) e `9512f6c` (revista), se algum dia precisar.

O Patrick ainda vai dar a opinião sobre o estúdio escuro.

## O que está pronto

- **As 6 cenas:**
  - geradas no Higgsfield com 12 créditos e conferidas: não têm rostos nem logotipos;
  - os originais ficam em `public/estudio/` e as versões web em `public/estudio/web/`;
  - os prompts estão em `.impeccable/imagens-higgsfield.md`, e a origem das imagens está no README;
  - restam 14 créditos no Higgsfield, e refazer uma cena custa 2.
- **A página:** `index.html`, `src/estudio.css` e `src/estudio.js`.
  - Seções: a mesa (capa), serviços, projetos, preços, como funciona, quem atende, dúvidas e contato.
  - Cores: fundo carvão #0E0D0C, texto #EDE6DC e um só acento, a luz da luminária (#F2A65A).
  - Fonte: Archivo larga nos títulos.
  - Movimento: a sala "acende" na chegada e cada cena acende ao rolar; com movimento reduzido, nada se move.
- **Contrato da direção:** `.impeccable/surfaces/estudio.md`.
- **Conferência:** capturas no computador (1440×900) e no celular (390×844), sem texto cortado nem ilegível.

## Para ver

```bash
npm install          # node_modules foi apagado para não pesar no OneDrive
npm run dev          # abre em http://127.0.0.1:5173
```

## Próximos passos

1. **Ouvir a opinião do Patrick sobre o estúdio escuro** e ajustar o que ele pedir.
2. **Revisão final da skill impeccable** (ainda não foi feita).
3. **Escrever o `DESIGN.md` do estúdio.** O do mapa foi apagado junto com o mapa.
4. **Foto do Patrick:** a seção "Quem atende" mostra "PB" até a foto chegar (elemento com `data-foto`).
5. **Publicar:**
   - decidir o nome do repositório e onde hospedar (Vercel ou GitHub Pages);
   - os caminhos de arquivos começam na raiz;
   - depois de publicar, trocar o `og:image` pelo endereço completo.
6. **Imagem de compartilhamento:** hoje é a foto da capa, sem texto. Dá para fazer uma com o nome e o título.

## O site antigo

O `patrick-borges`, na Vercel, continua no ar e não foi mexido.
