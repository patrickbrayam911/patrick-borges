---
name: Patrick Borges
description: O site é um mapa da cidade, e o Patrick é um pino que você pode tocar.
colors:
  terra: "#EEF1EB"
  quadra: "#E3E8E0"
  rua: "#FFFFFF"
  contorno: "#D3D9CF"
  contorno-forte: "#BFC8BB"
  agua: "#A6D0EE"
  parque: "#C8E4B8"
  tinta: "#0F1B2D"
  tinta-2: "#46546A"
  sinal: "#1E46E6"
  sinal-escuro: "#1532B4"
  sinal-claro: "#E4E9FF"
  placa-verde: "#0B6B45"
  amarelo: "#FFC738"
typography:
  display:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.22em"
rounded:
  botao-pequeno: "10px"
  botao: "12px"
  raio: "16px"
  folha: "20px"
  quadro: "22px"
  pilula: "999px"
spacing:
  margem-min: "20px"
  margem-max: "56px"
  secao-min: "80px"
  secao-max: "132px"
  intervalo: "16px"
components:
  botao:
    backgroundColor: "{colors.sinal}"
    textColor: "{colors.rua}"
    rounded: "{rounded.botao}"
    padding: "0 22px"
    height: "50px"
  botao-hover:
    backgroundColor: "{colors.sinal-escuro}"
  botao-linha:
    textColor: "{colors.tinta}"
    rounded: "{rounded.botao}"
    padding: "0 22px"
    height: "50px"
  botao-claro:
    backgroundColor: "{colors.rua}"
    textColor: "{colors.sinal}"
    rounded: "{rounded.botao}"
  cartao-lugar:
    backgroundColor: "{colors.rua}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.folha}"
    padding: "24px"
  placa:
    backgroundColor: "{colors.sinal}"
    textColor: "{colors.rua}"
    rounded: "{rounded.folha}"
  placa-verde:
    backgroundColor: "{colors.placa-verde}"
    textColor: "{colors.rua}"
    rounded: "{rounded.folha}"
  selo:
    backgroundColor: "{colors.terra}"
    textColor: "{colors.tinta-2}"
    rounded: "{rounded.pilula}"
    padding: "3px 8px"
  controle:
    backgroundColor: "{colors.rua}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.botao}"
    size: "44px"
---

# Design System: Patrick Borges

## Overview
**Creative North Star: "O Mapa da Cidade"**

O site é um mapa urbano moderno visto de dia, e o Patrick é o pino que se destaca nele. Tudo vem da cartografia: o
chão da página é a terra do mapa, as seções são separadas por avenidas, os projetos são pinos e os preços aparecem
numa placa de rua. A ideia que o visitante entende primeiro é a promessa do negócio: "coloco o seu negócio no mapa,
e você fala direto comigo".

O mundo é claro porque o visitante decide pelo celular, de dia, dentro do próprio comércio. A cor de ação é o
azul das placas de indicação: sério, legível e sem cara de tecnologia. Ficaram de fora, por decisão do Patrick, o
visual infantil de brinquedo, o fundo escuro com neon, a cara de template, de agência cara, de "hacker" e a
animação exagerada.

**Key Characteristics:**
- Mapa vetorial claro em tela cheia na chegada, com aproximação até o pino "p".
- Um único azul de ação, o azul-placa, para pino, rota e botões.
- Letra de placa de rodovia (Overpass) pesada nos títulos.
- Folhas brancas flutuando sobre o mapa, como nos apps de mapa.
- Preço numa placa de rua, com uma saída por pacote.

## Colors
Paleta de mapa em dia claro: terra e quadras em cinza-esverdeado frio, ruas brancas, água e parques em tons claros, e um
único azul forte de ação.

### Primary
- **Azul-placa** (#1E46E6): pino do Patrick, rota, botões principais, placa de preços e tudo o que é ação. Escurece
  para **Azul-placa escuro** (#1532B4) no hover; **Azul-placa claro** (#E4E9FF) é o fundo do símbolo de sites na legenda.

### Secondary
- **Verde-placa** (#0B6B45): só a placa de "Apps, sistemas e IA", o orçamento sob medida.

### Tertiary
- **Amarelo de faixa** (#FFC738): marcações pequenas (miolo do pino, pontos dos fatos, paradas alcançadas, marcadores da
  placa, seleção de texto). Nunca como fundo de área grande nem como cor de texto.

### Neutral
- **Terra** (#EEF1EB): chão de toda a página e do mapa.
- **Quadra** (#E3E8E0): quarteirões do mapa.
- **Rua** (#FFFFFF): ruas, folhas, cartões, topo e rodapé.
- **Contorno** (#D3D9CF) e **Contorno forte** (#BFC8BB): contorno das avenidas, bordas e botões de linha.
- **Água** (#A6D0EE) e **Parque** (#C8E4B8): só dentro do mapa.
- **Tinta** (#0F1B2D): textos principais. **Tinta 2** (#46546A): textos de apoio e pinos inativos.

### Named Rules
**A Regra do Pino Único.** No mapa, só o Patrick e o projeto selecionado ficam em azul-placa; os outros pinos ficam em
Tinta 2 até serem ativados. O azul marca presença e ação, nunca decoração.

## Typography
**Display Font:** Overpass Variable (fallback: system-ui, sans-serif). É derivada da letra das placas de rodovia:
pesada nos títulos, firme e sem cara de tecnologia. A mesma família serve ao texto corrido, em peso regular.

### Hierarchy
- **Display** (800, até 5.5rem, entrelinha 0.98, tracking -0.035em): só o título da chegada.
- **Headline** (800, até 3.6rem, entrelinha 1.02, tracking -0.03em, no máximo 18ch): títulos de seção.
- **Title** (800, 1.25rem, entrelinha 1.2, tracking -0.015em): títulos de itens, projetos e paradas.
- **Body** (400, 1.0625rem, entrelinha 1.6, linha de 60 a 66ch): textos corridos.
- **Label** (800, 0.8125rem, caixa-alta, tracking 0.22em): rótulos de mapa e o topo da placa.

### Named Rules
**A Regra da Letra de Placa.** Toda a página usa a Overpass. Preços usam números tabulares. Tracking nunca abaixo de
-0.04em, e nenhum texto acima de 6rem.

## Layout
- Largura máxima de 1240px, margem lateral de 20px a 56px (5vw).
- Seções com respiro vertical de 80px a 132px (10vw).
- Pontos de quebra: 700px (legenda em três colunas, mapa de projetos em 2:1 e rota horizontal) e 960px (navegação no
  topo, cartão de lugar ancorado ao lado do pino, cabeçalhos de seção fixos ao lado do conteúdo).
- A chegada ocupa a altura da tela (no mínimo 620px). No celular, o título fica em cima e o cartão de lugar é uma folha
  na base; no computador, o título fica à esquerda e o cartão flutua ao lado do pino.

### Named Rules
**A Regra da Avenida.** As seções se separam por uma avenida: faixa branca de 18px com contorno #D3D9CF de 3px em cima
e embaixo. Nada de linhas finas nem degradês como divisores.

## Elevation & Depth
O mapa é plano. Só o que flutua sobre ele tem sombra, sempre com deslocamento e desfoque.

**Shadow Vocabulary:**
- `0 18px 40px -14px rgba(15, 27, 45, 0.28), 0 2px 6px rgba(15, 27, 45, 0.08)`: folhas sobre o mapa (cartão de lugar,
  destino).
- `0 8px 20px -10px rgba(15, 27, 45, 0.25), 0 1px 3px rgba(15, 27, 45, 0.06)`: legenda, mapa de projetos, controles,
  cartão de projeto ativo.
- `0 6px 14px -6px rgba(30, 70, 230, 0.55)`: botão azul.
- `0 22px 40px -18px rgba(21, 50, 180, 0.6)`: placa de preços.
- Pinos: contorno branco de 2px (quatro sombras sem desfoque) e sombra projetada `0 10px 8px rgba(15, 27, 45, 0.28)`.

### Named Rules
**A Regra da Folha sobre o Mapa.** Sombra só em folha que flutua sobre o mapa ou em placa. Seções e textos ficam no chão.

## Shapes
Cantos arredondados e firmes, nunca pílulas em botões: botões de 12px (10px no pequeno), cartões de projeto de 16px,
folhas e placas de 20px, mapa de projetos de 22px e cartão do destino de 24px. Selos e rótulos de pino são pílulas
(999px). A placa leva uma borda interna branca de 3px, a 7px da borda, como uma placa de rua de verdade. Os pinos
seguem o desenho do "p": haste vertical e cabeça em anel, com miolo amarelo.

## Components
**Botões.** Firmes e diretos. O principal é azul-placa com texto branco (12px de raio, 50px de altura, 22px nas
laterais), escurece e sobe 1px no hover. O de linha tem contorno forte e fica azul no hover. O claro é branco com texto
azul, usado dentro da placa. Foco: anel de 3px em Tinta (branco dentro da placa).

**Cartão de lugar (assinatura).** Uma folha branca de 20px com monograma ou foto, nome, o que faz, a frase "Eu desenho,
programo e respondo", fatos com pontos amarelos e as ações. No celular é uma folha na base com alça; no computador
flutua ao lado do pino, com um bico apontando para ele.

**Placa de preços (assinatura).** Placa azul com borda interna branca; cada pacote é uma saída (seta de saída, nome,
frase curta, valor em números tabulares). Toque abre o que vem no pacote e o botão claro "Quero o ...". A placa verde é
o orçamento sob medida.

**Pinos e mapa de projetos.** Pinos clicáveis com rótulo em pílula branca; o ativo cresce 25% e fica azul. Os pinos e o
carrossel de cartões andam juntos, e controles quadrados de 44px (como os de zoom de um mapa) passam os cartões.

**Legenda.** Painel branco com um item por serviço: símbolo desenhado num quadrado de 48px com a cor do papel no mapa,
título, descrição e o preço em pílula.

**Rota.** Linha de 6px que se preenche de azul conforme a rolagem, com paradas que ficam amarelas quando alcançadas.

**Selos.** Pílulas em caixa-alta: "Mostruário" (terra), "Demonstração" e "Cliente real" (verde claro).

## Do's and Don'ts

### Do:
- **Do** usar o azul-placa (#1E46E6) só para ação e presença: pino do Patrick, rota, botões, placa.
- **Do** separar seções com a avenida de 18px.
- **Do** marcar todo mostruário como "Mostruário" e todo cliente real como "Cliente real", sem pino, nome nem link.
- **Do** mostrar preço em placa, com números tabulares.
- **Do** manter a chegada estática quando o sistema pede movimento reduzido.

### Don't:
- **Don't** usar fundo escuro com neon nem visual de brinquedo: foram as anti-referências do Patrick.
- **Don't** colocar etiqueta ou "sobretítulo" acima de títulos, texto em degradê, vidro desfocado de enfeite ou
  sombras duras sem desfoque.
- **Don't** usar o amarelo como fundo de área grande nem como cor de texto.
- **Don't** usar o separador "·" no meio de frases em Overpass: o ponto cola na palavra seguinte; use vírgula ou
  quebre a linha.
- **Don't** inventar depoimentos, números de clientes ou avaliações.
