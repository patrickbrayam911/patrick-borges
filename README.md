# Patrick Borges — seu site sai desta mesa

![A mesa de trabalho do Patrick à noite, com dois monitores, um caderno de rascunhos e chuva na janela](public/estudio/web/01-capa-1200.webp)

Site principal de **Patrick Borges**, desenvolvedor em Curitiba que faz sites, aplicativos, sistemas e automação com
IA para pequenos negócios.
O conceito: **uma visita ao estúdio do Patrick à noite.** Cada seção é um canto da mesma sala, numa foto de tela
cheia. O texto fica na parte escura de cada cena, onde a luminária não alcança. A ideia é mostrar, sem dizer, que
quem atende é quem faz.

**Ver online:** https://patrick-borges.vercel.app

## Destaques

- **Cinco cenas no estúdio e a cidade lá fora.** As cenas mostram:
  - a mesa (capa);
  - as mãos no teclado (serviços);
  - o monitor com os projetos;
  - a proposta na mesa (preços);
  - o celular com a conversa (como funciona);
  - Curitiba à noite, vista do alto (contato).

  As cenas do estúdio não têm rostos nem logotipos.
- **A sala acende.** Na chegada, a foto da mesa sai do escuro e o título sobe por uma máscara. Ao rolar, cada cena
  nova acende do mesmo jeito (scroll-driven animations do CSS, sem biblioteca).
- **Uma só cor de ação.** Fundo carvão e a luz âmbar da luminária, que só aparece em preços, no botão do WhatsApp e
  no foco do teclado. Toda a outra cor vem das fotos.
- **Feito para o celular primeiro.** Cada foto tem o ponto de foco ajustado para o recorte vertical. No celular, os
  projetos viram um carrossel com botões.
- **Honesto.** Os mostruários são marcados como fictícios, a cliente real aparece anonimizada (sem nome nem link) e
  não há depoimento ou número inventado.
- **Acessível.** Respeita o movimento reduzido (nada se mexe), tem foco visível pelo teclado, link para pular ao
  conteúdo e contraste AA.

## Stack

- [Vite](https://vite.dev) com HTML, CSS e JavaScript puros, sem framework
- Fonte [Archivo](https://fontsource.org/fonts/archivo) variável (eixo de largura), servida pelo próprio site
- Imagens geradas no [Higgsfield](https://higgsfield.ai); Python (Pillow) para as versões WebP
- Design conduzido com a skill [impeccable](https://github.com/pbakaus/impeccable): `PRODUCT.md` (o negócio) e
  `.impeccable/` (contrato da direção e prompts das imagens)

## Rodando localmente

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # gera dist/
npm run preview   # serve o build
python -I tools/gerar-cenas.py public/estudio   # refaz as versões WebP das cenas
```

## Estrutura

```
index.html              # a página inteira
src/
├─ estudio.js           # WhatsApp com mensagem pronta, chegada, topo, carrossel
└─ estudio.css          # cores, fonte, cenas, componentes, responsivo e movimento
public/
├─ estudio/*.jpg        # as 5 cenas do Higgsfield e a foto de Curitiba (2688×1520)
├─ estudio/web/*.webp   # as mesmas cenas em 1200, 1800 e 2688 px
├─ patrick/*.webp       # foto do Patrick (880 e 1320 px)
├─ projetos/*.webp      # prints dos projetos (960×600)
├─ og-image.jpg         # imagem de compartilhamento
├─ robots.txt · sitemap.xml
└─ favicon.svg          # o "p" de pin (+ PNGs de 32 e 180 px)
tools/                  # versões WebP das cenas, foto do Patrick, imagem de compartilhamento
PRODUCT.md              # o negócio
CONTINUAR.md            # onde o trabalho parou
```

## Origem das imagens

- `public/estudio/01-capa.jpg` a `05-*.jpg`:
  - geradas no Higgsfield em 13/12/2026, com o modelo GPT Image 2.6, em 16:9, 2k e qualidade alta, por 2 créditos
    cada;
  - os prompts estão em `.impeccable/imagens-higgsfield.md`;
  - as cenas são inventadas: nenhuma pessoa real aparece, além das mãos da cena 2;
- `public/estudio/06-contato.jpg`:
  - foto real de Curitiba à noite, de [legendeddieoficial no Pexels](https://www.pexels.com/photo/aerial-photography-of-cityscape-at-nighttime-4608883/),
    sob a [licença do Pexels](https://www.pexels.com/license/) (uso comercial livre, crédito opcional);
  - cortada em 16:9, escurecida e com o roxo do céu tirado, para combinar com o carvão do site;
  - substituiu em 14/12/2026 a cena gerada da sala vista da porta, que continua no histórico do git.
- `public/projetos/*.webp`:
  - prints dos próprios mostruários do Patrick, tirados dos READMEs de cada repositório;
  - o print do estúdio de pilates é a versão anonimizada, com logo e slogan borrados.
- `public/patrick/`:
  - foto do Patrick, enviada por ele;
  - o fundo foi tirado no próprio computador com `tools/preparar-foto.py` (rembg);
  - ele foi posto sobre o carvão do site, e só a cor foi ajustada;
  - a foto original não fica no projeto.
- `public/og-image.jpg`: imagem de compartilhamento (1200×630), renderizada a partir de `tools/og-image.html`.
- `public/favicon.svg`: desenhado à mão; os PNGs saem dele.

## Créditos

Site de **Patrick Borges**. Fonte Archivo (licença SIL Open Font License).
