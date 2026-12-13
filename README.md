# Patrick Borges — coloco o seu negócio no mapa

![Mapa da cidade com o pino de Patrick Borges e o título "Coloco o seu negócio no mapa. E falo direto com você."](public/og-image.png)

Site principal de **Patrick Borges**, desenvolvedor em Curitiba que faz sites, aplicativos, sistemas e automação com
IA para pequenos negócios.
O conceito: **o site é um mapa da cidade, e o Patrick é um pino**. Na chegada, o mapa aproxima até o pino "p" e o
cartão dele sobe com o que ele faz e o botão do WhatsApp. Ao rolar, os projetos viram pinos no mapa, os preços aparecem
numa placa de rua e uma rota leva até a conversa.

**Ver online:** a publicar.

> **Três versões em teste.** Este README descreve a primeira, o mapa (`index.html`). As outras duas são a capa de
> revista (`revista.html`) e o **estúdio escuro** (`estudio.html`), a mais recente: uma visita ao estúdio do Patrick
> à noite, com 6 fotos geradas no Higgsfield em tela cheia. O estado de cada uma e o próximo passo estão em
> [CONTINUAR.md](CONTINUAR.md).

## Destaques

- **Um mapa desenhado por código.** O `tools/gerar-mapa.py` desenha a cidade em SVG: bairros como células de Voronoi,
  cada um com a malha de ruas no seu ângulo, avenidas nas divisas, rio com pontes, parques, lago e via rápida. É uma
  ilustração, sem dados de terceiros.
- **Preço na placa.** Os três pacotes de site são as saídas de uma placa azul de rua; tocar numa saída abre o que vem
  no pacote e o botão do WhatsApp com a mensagem daquele pacote.
- **Pinos e cartões juntos.** No mapa de projetos, tocar num pino leva o carrossel ao cartão certo, e rolar o carrossel
  acende o pino. Botões de anterior/próximo, como os de zoom de um mapa, ajudam quem usa mouse.
- **Feito para o celular primeiro.** No celular, o cartão do Patrick é uma folha na base da tela, como nos apps de
  mapa; no computador, ele flutua ao lado do pino.
- **Honesto.** Mostruários marcados como fictícios, cliente real anonimizada (sem nome, link ou pino) e nenhum
  depoimento ou número inventado.
- **Acessível.** Movimento reduzido respeitado (a chegada fica parada), foco visível pelo teclado, link para pular
  ao conteúdo, contraste AA e textos legíveis no celular.

## Stack

- [Vite](https://vite.dev) com HTML, CSS e JavaScript puros, sem framework
- Fonte [Overpass](https://fontsource.org/fonts/overpass) (variável), servida pelo próprio site
- Python para desenhar o mapa · Playwright para as capturas de teste
- Design conduzido com a skill [impeccable](https://github.com/pbakaus/impeccable): `PRODUCT.md` (o negócio),
  `DESIGN.md` (o sistema visual) e `.impeccable/` (contrato da direção e revisão final)

## Rodando localmente

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # gera dist/
npm run preview   # serve o build
npm run mapa      # redesenha src/assets/mapa.svg
```

## Estrutura

```
index.html              # versão do mapa
revista.html            # versão capa de revista
estudio.html            # versão estúdio escuro
src/
├─ main.js              # chegada animada, WhatsApp, pinos e carrossel, rota
├─ styles.css           # o mundo do mapa (cores, fonte, componentes, responsivo)
├─ revista.js · revista.css
├─ estudio.js · estudio.css
└─ assets/mapa.svg      # o mapa desenhado pelo tools/gerar-mapa.py
public/
├─ estudio/*.jpg        # as 6 cenas originais do Higgsfield (2688×1520)
├─ estudio/web/*.webp   # as mesmas cenas em 1200, 1800 e 2688 px (tools/gerar-cenas.py)
├─ projetos/*.webp      # prints dos projetos (960×600)
├─ og-image.png         # imagem de compartilhamento (origem: tools/og-image.html)
└─ favicon.svg          # o "p" de pin (+ PNGs de 32 e 180 px)
tools/                  # gerador do mapa e fonte da imagem de compartilhamento
PRODUCT.md · DESIGN.md  # o negócio e o sistema visual
```

## Origem das imagens

- `src/assets/mapa.svg`: gerado por `tools/gerar-mapa.py` (semente 7).
- `public/og-image.png`: renderizado a partir de `tools/og-image.html`, com o mapa e a fonte do site.
- `public/projetos/*.webp`: prints dos próprios mostruários do Patrick, tirados dos READMEs de cada repositório; o do
  estúdio de pilates é a versão anonimizada (logo e slogan borrados).
- `public/favicon.svg`: desenhado à mão; os PNGs saem dele.
- `public/estudio/01-capa.jpg` a `06-contato.jpg`: geradas no Higgsfield em 13/12/2026 (modelo GPT Image 2.6, 16:9,
  2k, qualidade alta, 2 créditos cada), com os prompts de `.impeccable/imagens-higgsfield.md`. Cenas inventadas, sem
  pessoas reais além das mãos da cena 2.

## Pendente

- **Foto do Patrick:** o cartão da chegada e a seção "Quem atende é quem faz" mostram o monograma "PB" até a foto
  chegar (elementos com `data-foto`).
- **Endereço final:** `og:image` usa caminho relativo; depois da publicação, trocar pelo endereço completo.

## Créditos

Site de **Patrick Borges**. Fonte Overpass (licença SIL Open Font License).
