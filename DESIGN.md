---
name: ASTRO
description: Sites, apps, sistemas e agentes de IA do Patrick Borges, contados como uma missão noturna.
colors:
  noite: "#05080d"
  ceu: "#101a26"
  ambar: "#f2a65a"
  ambar-claro: "#f6b874"
  brilho: "#fff4e2"
  papel: "#ede6dc"
  titulo: "#f6f1ea"
  apoio: "#c3c9d2"
  texto-cartao: "#b9c1cc"
  cinza: "#aab3c0"
  tinta: "#0e0d0c"
  fio: "rgb(237 230 220 / 0.14)"
  vidro: "rgb(8 13 21 / 0.55)"
  azul-pulsar: "#7fb0ff"
  verde-sonda: "#7fd6a8"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 0.9rem + 4.5vw, 5.4rem)"
    fontWeight: 680
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  palco:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 0.9rem + 4.4vw, 4.75rem)"
    fontWeight: 720
    lineHeight: 0.95
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(1.65rem, 1.1rem + 2.2vw, 2.9rem)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 118"
  numero:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(9.5rem, 4rem + 16vw, 19rem)"
    fontWeight: 760
    lineHeight: 0.78
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  marca:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 720
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum'"
  label:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.02em"
  label-caps:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  botao: "3px"
  imagem: "8px"
  cena: "10px"
  painel: "12px"
  capsula: "999px"
spacing:
  margem: "clamp(1.25rem, 0.6rem + 3.2vw, 5rem)"
  topo: "3.75rem"
  miolo: "72rem"
  secao: "clamp(3.5rem, 8vw, 6rem)"
  cartao: "1.6rem 1.5rem 1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.botao}"
    padding: "0.9rem 1.5rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.ambar-claro}"
  button-small:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.botao}"
    padding: "0.45rem 0.95rem"
    height: "2.5rem"
  nav-capsula:
    backgroundColor: "rgb(10 16 26 / 0.62)"
    textColor: "{colors.cinza}"
    rounded: "{rounded.capsula}"
    height: "3.4rem"
  painel:
    backgroundColor: "{colors.vidro}"
    rounded: "{rounded.painel}"
  card-agente:
    backgroundColor: "{colors.vidro}"
    rounded: "{rounded.painel}"
    padding: "{spacing.cartao}"
  link-seta:
    textColor: "{colors.papel}"
    typography: "{typography.body}"
  tag-mono:
    textColor: "{colors.cinza}"
    typography: "{typography.label}"
---

# Design System: ASTRO

## Overview

**Creative North Star: "Missão noturna"**

O site inteiro é uma missão espacial que acontece de noite. O visitante chega num céu estrelado em vídeo, vê os
projetos em órbita, confere o painel de embarque (preços), conhece a tripulação, acompanha a contagem regressiva e
termina na "próxima missão": o negócio dele. Uma seção nova entra como mais uma etapa da missão, nunca como um bloco
de site genérico.

O céu é o palco e nunca acaba: um único vídeo fica preso atrás da página e só escurece por baixo do texto, sem
amanhecer, dia ou seção clara. Sobre ele há vidro escuro, tipografia larga e uma única luz quente, o âmbar da
estrela cadente, que aponta para o que se pode fazer. A seriedade vem da precisão (dados em fonte mono, réguas,
painéis), e o calor vem dos personagens e da voz em primeira pessoa do Patrick.

O site precisa parecer moderno, sério e com impacto visual. Não pode parecer brinquedo, template, agência cara e
distante nem "hacker". O Patrick recusou: a arte de massinha e de brinquedo, as etiquetas flutuando no herói, a
faixa infinita em âmbar, a janela de projetos com abas, os passos em cartões genéricos, a trajetória de foguete e
a corda presa no mascote.

**Key Characteristics:**
- Noite contínua: um céu em vídeo atrás de tudo, com véu escuro controlado pela rolagem.
- Uma cor de ação: o âmbar, como rastro de estrela cadente.
- Títulos em Archivo larga (118 a 125% de largura) e dados em IBM Plex Mono.
- Vidro escuro com borda fina no lugar de cartões sólidos.
- Movimento conduzido pela rolagem, sempre com versão parada.
- Personagens 3D (a tripulação) com acabamento de produto premium.

## Colors

Quase tudo é noite azulada e papel claro. O âmbar é a única luz quente e aparece pouco, de propósito.

### Primary
- **Âmbar estrela cadente** (#f2a65a): preços, botão do WhatsApp, foco do teclado, o projeto em destaque na
  órbita, a função de cada agente, o "T−" da contagem e o rastro (linha de 2px com degradê). Ao passar o mouse no
  botão, vira o **âmbar claro** (#f6b874).
- **Brilho** (#fff4e2): só o ponto mais quente, ou seja, a cabeça do cometa no rastro dos preços, o zero aceso da
  contagem e a luz do Star Border.

### Secondary
- **Azul PULSAR** (#7fb0ff) e **verde SONDA** (#7fd6a8): só como halo atrás do personagem no cartão do agente,
  a 22% de opacidade. O halo da ÓRBITA é o próprio âmbar. Essas cores nunca vão para texto nem para botões.

### Neutral
- **Noite** (#05080d): o chão da página e a base do vídeo, atrás das montanhas. É o fundo do `body`, do véu e dos
  degradês de leitura.
- **Céu** (#101a26): o meio do céu no vídeo; serve de referência para os tons de vidro.
- **Vidro** (rgb(8 13 21 / 0.55)): fundo dos painéis, com desfoque.
- **Papel** (#ede6dc): o texto principal. **Título** (#f6f1ea) só no h1.
- **Apoio** (#c3c9d2): parágrafos de apoio sobre o céu. **Texto de cartão** (#b9c1cc): parágrafos dentro de
  painéis e cartões.
- **Cinza** (#aab3c0): navegação, legendas, notas, régua e rodapé.
- **Fio** (rgb(237 230 220 / 0.14)): divisórias de 1px entre itens de lista, pacotes e passos.
- **Tinta** (#0e0d0c): o texto sobre o âmbar (botões, seleção, link de pular).

### Named Rules
**A Regra da Estrela Cadente.** O âmbar marca ação, preço ou "o que está acontecendo agora". Nunca vira fundo de
área grande nem enfeite. Teste: numa tela qualquer, cada uso do âmbar responde "onde clico?", "quanto custa?" ou
"em que ponto estou?".

**A Regra da Noite Contínua.** Nenhuma seção tem fundo sólido próprio. Tudo fica sobre o mesmo céu fixo, escurecido
pelo véu (`--veu`) e por degradês de #05080d. Não há seção clara, branca ou de dia.

## Typography

**Fonte de títulos e corpo:** Archivo Variable (fallback Archivo, system-ui), usando o eixo de largura. Títulos vão
de 115 a 125% de largura, firmes e espaciais, e o corpo fica na largura normal.
**Fonte de dados:** IBM Plex Mono (fallback ui-monospace), para legendas de instrumento: tipo do projeto,
manutenção, cabeçalho do painel, "T−", régua da contagem e função dos agentes.

### Hierarchy
- **Display** (680, clamp(2.2rem → 5.4rem), altura de linha 1, −0.035em, largura 125%): só o h1 do herói, com
  `text-wrap: balance` e sombra de texto para ler sobre o céu. As palavras sobem do desfoque na chegada, e
  "lançamento" acende em âmbar e esfria.
- **Palco** (720, clamp(2.5rem → 4.75rem), 0.95, −0.04em, largura 125%): o título que é a própria cena,
  "Próxima missão: o seu negócio.", com a segunda linha em âmbar. "Projetos no ar.", no centro da órbita, é a
  headline ampliada para clamp(2.1rem → 5.25rem), com sombra de texto.
- **Headline** (650, clamp(1.65rem → 2.9rem), 1.06, −0.03em, largura 118%): o h2 de cada seção.
- **Número** (760, clamp(9.5rem → 19rem), 0.78, −0.04em, largura 125%, algarismos tabulares): os dígitos da
  contagem regressiva.
- **Title** (650, 1.2rem, largura 115 a 118%): nome do pacote, do projeto e dos passos. Os nomes dos agentes usam
  720 e largura 125%, com tracking aberto (+0.04em) e em maiúsculas.
- **Marca** (720, 1.15rem, largura 125%, +0.06em): "ASTRO" no topo, ao lado do símbolo.
- **Body** (400, 1.0625rem, 1.55, algarismos tabulares): todo o texto corrido, com medida máxima de 31 a 46rem
  (ou 40ch nos projetos).
- **Label** (Plex Mono 500, 0.8125rem, +0.02em): dados e funções. **Label caps** (Plex Mono 400, 0.75rem, +0.06em,
  maiúsculas) só no cabeçalho do painel de preços.

### Named Rules
**A Regra da Largura.** Quanto mais importante o título, mais largo ele é (de 115 a 125%), e o corpo fica sempre na
largura normal. A fonte mono é só para dados curtos, nunca para frases ou parágrafos.

## Layout

- **Miolo:** `min(100% − 2 × margem, 72rem)`, centralizado. A margem lateral é `clamp(1.25rem, 0.6rem + 3.2vw, 5rem)`.
- **Topo fixo** de 3.75rem; ao rolar, vira uma cápsula solta de no máximo 60rem.
- **Seções:** respiro vertical entre clamp(3.5rem, 8vw, 6rem) e clamp(4.5rem, 10vw, 8rem). O herói e o fim ocupam
  a tela toda (100svh; o fim até 60rem).
- **Herói:** centralizado. As outras seções alinham à esquerda, exceto a órbita, que é centralizada.
- **Grades:** projetos em 1 coluna, 2 a partir de 640px e 4 a partir de 1100px; agentes em 1 coluna, 3 a partir de
  800px; preços em lista no celular e tabela de 4 colunas (11rem, 11.5rem, 1fr, 13.5rem) a partir de 900px.
- **Contagem:** a seção tem 380svh e um palco preso (sticky) de 100svh. Sem JavaScript ou com movimento reduzido,
  vira uma lista de passos.
- **Pontos de quebra:** 480, 640, 700, 800, 900 e 1100px. O celular vem primeiro: no celular a órbita passa das
  bordas (175% de largura) e os botões do herói e do fim ocupam a largura toda.

## Elevation & Depth

A profundidade vem do céu, não de cartões empilhados. As superfícies são **vidro escuro** sobre o vídeo: fundo
`rgb(8 13 21 / 0.55)` com `backdrop-filter: blur(18px) saturate(1.25)` e borda de 1px em papel a 12%. Sem suporte a
desfoque, o fundo vai para 0.9 de opacidade. O topo usa o mesmo vidro (blur de 16px).

**Shadow Vocabulary:**
- **Flutuação de personagem** (`drop-shadow(0 24px 30px rgb(0 0 0 / 0.55))`): o mascote no topo da tripulação, na
  contagem e no fim. Nos cartões, a sombra é menor (`0 14px 18px rgb(0 0 0 / 0.45)`) e há uma elipse de sombra no
  chão que respira junto.
- **Imagem em órbita** (`0 14px 32px rgb(0 0 0 / 0.5)`): as imagens dos projetos.
- **Cápsula do topo** (`0 12px 32px -8px rgb(0 0 0 / 0.6)`): só depois que a página rola.
- **Texto sobre o céu** (`0 0.06em 0.5em rgb(2 4 8 / 0.55)`): h1 e títulos de palco.

### Named Rules
**A Regra do Vidro.** Painéis não têm sombra: são vidro com borda fina. Só ganha sombra o que flutua (personagens,
imagens da órbita, a cápsula do topo).

## Shapes

Cantos quase retos nos elementos de ação e cantos suaves no que é "janela":
- **Botão:** 3px, um corte preciso de instrumento. Na cápsula do topo, o botão pequeno vira pílula.
- **Imagem de projeto:** 8px. **Cena do agente:** 10px. **Painel:** 12px.
- **Cápsula** (999px): o topo depois da rolagem e o botão de pausar o vídeo (círculo).
- **Linhas:** divisórias de 1px em fio e rastros de 1 a 2px em âmbar com degradê nas pontas (a régua da contagem,
  o cometa dos pacotes e o horizonte do herói).
- **Símbolo da marca:** planeta com anel elíptico inclinado em −28° e uma lua âmbar. É o mesmo desenho no topo, no
  favicon e na imagem de compartilhamento.

## Components

### Botão principal
Ação única e quente. Fundo âmbar, texto tinta, peso 620, raio de 3px, altura mínima de 3.5rem (2.5rem no pequeno,
3.75rem no grande), ícone de conversa à esquerda. Ao passar o mouse, fica âmbar claro; ao clicar, desce 1px. O
botão do herói tem o Star Border (uma luz #fff4e2 correndo pela borda). Todo botão principal abre o WhatsApp com
mensagem pronta.

### Topo e navegação
Vidro fixo; depois de rolar, vira uma cápsula de vidro solta no céu. A navegação fica em cinza 0.9375rem e passa a
papel com o mouse. Ela some abaixo de 640px, e lá ficam só a marca e o botão WhatsApp.

### Painel de embarque (preços)
Painel de vidro com cabeçalho em label caps (missão, investimento, o que vai a bordo, embarque). Cada pacote é uma
linha inteira clicável: nome em title, valor em âmbar (700, largura 125%), descrição em texto de cartão e
manutenção em label mono. Ao passar o mouse, a linha esquenta (âmbar a 5%) e um cometa âmbar corre pela linha de
baixo.

### Órbita de projetos (componente assinatura)
Elipse inclinada em −8°, com trilha tracejada em âmbar a 45% e o título de palco no centro. As imagens têm
proporção 0.625, raio de 8px e borda papel a 16%. A órbita se arrasta, desacelera ao passar o mouse e traz para a
frente o projeto escolhido na lista. Embaixo fica a lista de projetos, sempre visível: o projeto da frente acende
(fio, nome e tipo em âmbar e papel).

### Cartão de agente
Vidro com uma cena de 16 a 19rem: halo da cor do agente, quatro estrelas pontuais, o personagem e a sombra no chão.
Embaixo vêm o nome em maiúsculas largas e a função em label âmbar. Ao passar o mouse, a borda fica âmbar a 40% e o
cartão sobe 3px.

### Personagens animados
Vídeo com fundo transparente no lugar da imagem:
- WebM VP9 com alfa nos navegadores baseados no Chrome;
- MP4 empilhado (cor em cima, máscara embaixo) num canvas WebGL no iPhone, no Safari e no Firefox;
- imagem parada com movimento reduzido ou quando o vídeo é recusado.

O vídeo só toca enquanto está na tela.

### Contagem regressiva
T− em mono âmbar, um dígito gigante em número, o passo da vez e uma régua que se preenche em âmbar. Os dígitos e
os passos entram de baixo com desfoque e saem por cima. O zero acende em brilho. No T−0, o mascote decola.

### Named Rules
**A Regra do Movimento Opcional.** Tudo que se mexe tem uma versão parada que funciona: movimento reduzido, sem
JavaScript ou iPhone em modo de economia. A rolagem conduz; nada roda em loop chamativo perto do texto.

**A Regra da Tripulação Fixa.** A tripulação é só ÓRBITA (atendimento, âmbar), PULSAR (agendamento, azul), SONDA
(relatórios, verde) e o mascote. Todos têm o mesmo traço 3D premium (traje fosco off-white, viseira escura com
olhos acesos, luz de contorno âmbar) e são gerados sobre fundo liso escuro para recorte, com os prompts de
`.impeccable/prompts-agentes.md`.

## Do's and Don'ts

### Do:
- **Do** manter o céu fixo atrás de tudo e escurecer só com o véu e com degradês de #05080d.
- **Do** usar o âmbar (#f2a65a) apenas em ação, preço, foco e no item "da vez".
- **Do** escrever títulos em Archivo larga (118 a 125%) com tracking negativo e `text-wrap: balance`.
- **Do** colocar dados curtos em IBM Plex Mono (0.75 a 0.8125rem), com corpo na largura normal.
- **Do** usar vidro escuro (rgb(8 13 21 / 0.55), blur de 18px, borda de 1px) para painéis e cartões.
- **Do** entrar com movimento usando a curva `cubic-bezier(0.16, 1, 0.3, 1)` e dar a toda animação uma versão parada.
- **Do** ligar cada botão de ação ao WhatsApp com mensagem pronta e falar em primeira pessoa ("eu desenho e programo").
- **Do** contar seções novas como etapas da missão (embarque, tripulação, contagem, próxima missão).

### Don't:
- **Don't** criar seções claras, de dia ou com fundo sólido próprio.
- **Don't** usar arte de massinha, plástico ou brinquedo nos personagens, nem foguete com trajetória ou corda no mascote.
- **Don't** pôr etiquetas flutuando no herói, faixa infinita (marquee) em âmbar ou janela de projetos com abas.
- **Don't** usar o âmbar como fundo de área grande, nem misturar dourado solene com preto.
- **Don't** usar mono em frases, nem títulos em largura normal ao lado de outros largos.
- **Don't** dar sombra a painéis; a sombra é só do que flutua.
- **Don't** inventar depoimentos, números ou agentes além de ÓRBITA, PULSAR e SONDA.
- **Don't** fazer o site parecer template, agência cara e distante ou "hacker".
