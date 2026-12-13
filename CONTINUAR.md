# Onde paramos (13/12/2026)

Documento para retomar o site principal novo do Patrick em outra sessão.

## As três versões

| Página | Direção | Situação |
|---|---|---|
| `index.html` | Mapa da cidade (claro, Patrick como pino) | Recusada: "parece que seria para trânsito". |
| `revista.html` | Capa de revista (vermelho, Patrick na capa) | Recusada: "fraco". |
| `estudio.html` | **Estúdio escuro**: visita ao estúdio do Patrick à noite, 6 fotos em tela cheia | **Atual.** Feita em 13/12, aguardando a opinião do Patrick. |

## Estúdio escuro: o que está pronto

- **Cenas:** as 6 imagens foram geradas no Higgsfield com 12 créditos e conferidas: sem rostos e sem logotipos.
  - Ficam em `public/estudio/`; as versões web estão em `public/estudio/web/`.
  - Os prompts estão em `.impeccable/imagens-higgsfield.md`, e a origem de cada imagem está no README.
  - Restam 14 créditos no Higgsfield. Refazer uma cena custa 2.
- **Página:** `estudio.html`, com `src/estudio.css` e `src/estudio.js`.
  - Tem 8 seções: a mesa (capa), serviços, projetos, preços, como funciona, quem atende, dúvidas e contato.
  - Cores: fundo carvão #0E0D0C, texto #EDE6DC e um só acento, a luz da luminária (#F2A65A).
  - Fonte: Archivo larga nos títulos.
  - Movimento: na chegada a sala "acende"; ao rolar, cada cena nova acende do mesmo jeito. Com movimento reduzido,
    nada se mexe.
- **Contrato da direção:** `.impeccable/surfaces/estudio.md`.
- **Conferido:** capturas no computador (1440×900) e no celular (390×844), sem texto cortado nem ilegível.

## Para ver

```bash
npm install          # só se a pasta node_modules não existir
npm run dev          # abre em http://127.0.0.1:5173/estudio.html
```

## Próximos passos

1. **O Patrick dá a opinião sobre o estúdio escuro.** Se aprovar, ele vira a página principal:
   - `estudio.html` passa a ser `index.html`;
   - o mapa e a revista podem ser apagados;
   - o DESIGN.md é reescrito para o estúdio (hoje ele descreve o mapa).
2. **Revisão final da skill impeccable**, que ainda não foi feita no estúdio.
3. **Foto do Patrick:** a seção "Quem atende" mostra "PB" até a foto chegar (elemento com `data-foto`).
4. **Publicar:**
   - decidir o nome do repositório e onde hospedar (Vercel ou GitHub Pages);
   - os caminhos de arquivos começam na raiz;
   - trocar o `og:image` pelo endereço completo.
5. **Imagem de compartilhamento** do estúdio: hoje usa a foto da capa.

## O site antigo

`patrick-borges` na Vercel continua no ar e não foi mexido.
