# ASTRO — do primeiro contato ao lançamento

![Primeira tela do ASTRO: céu estrelado com a Via Láctea, o título "Do primeiro contato ao lançamento, comigo." e o botão do WhatsApp](docs/screenshots/capa.webp)

**ASTRO** é a marca de **Patrick Borges**, que desenha e programa sites, aplicativos, sistemas e agentes de IA
para pequenos negócios de todo o Brasil.

O conceito do site é uma **missão espacial**. O visitante entra num céu noturno em vídeo, vê os projetos girando em
órbita, conhece a tripulação de agentes de IA e acompanha a contagem regressiva até o lançamento do próprio site.
Quem responde no WhatsApp é o próprio Patrick.

**Ver online:** https://patrick-borges.vercel.app

| Projetos em órbita | Preços |
| --- | --- |
| ![Os projetos girando numa órbita em volta do título "Projetos no ar."](docs/screenshots/projetos.webp) | ![Tabela de preços com os pacotes Essencial, Profissional e Premium 3D](docs/screenshots/precos.webp) |
| **A tripulação** | **Contagem regressiva** |
| ![Os agentes ÓRBITA, PULSAR e SONDA em cards, com o mascote flutuando](docs/screenshots/tripulacao.webp) | ![A contagem em T−1, com o passo "Desenho e programo" e o mascote ao lado](docs/screenshots/como-funciona.webp) |

<p align="center">
  <img src="docs/screenshots/celular.webp" alt="A primeira tela no celular" width="300" />
  <img src="docs/screenshots/final.webp" alt="Seção final: Próxima missão: o seu negócio." width="520" />
</p>

## Destaques

- **Céu em vídeo do começo ao fim.** O fundo é um céu noturno em vídeo, preso atrás da página. Ele sai do escuro na
  chegada, roda a 60% da velocidade e escurece por baixo das seções para o texto continuar legível. Um botão permite
  pausar o vídeo.
- **Projetos em órbita.** Os 8 projetos giram numa elipse em volta do título e dá para arrastar a órbita.
  - Passar o mouse num projeto da lista traz a imagem dele para a frente.
  - A lista acende o projeto que está na frente da órbita.
- **A tripulação.** Os três agentes de IA (ÓRBITA no atendimento, PULSAR na agenda, SONDA nos relatórios) e o mascote
  são personagens 3D animados em vídeo com fundo transparente.
  - Os vídeos só carregam quando a seção chega perto da tela.
  - No Chrome, no Edge e no Android eles tocam como WebM com fundo transparente.
  - No iPhone, no Safari e no Firefox, que não mostram essa transparência, tocam como um MP4 "empilhado" (a cor em
    cima e a máscara embaixo), que um `<canvas>` WebGL junta em tempo real.
- **Contagem regressiva.** "Como funciona" fica presa na tela e a rolagem conduz a contagem de T−3 a T−0, um passo
  por número. No zero, o astronauta decola.
- **Uma cor de ação.** Tudo é noite, e o âmbar (a estrela cadente) só aparece nos preços, no botão do WhatsApp, no
  foco do teclado e nos destaques.
- **WhatsApp com mensagem pronta.** Os botões abrem a conversa já com o assunto escrito: o pacote escolhido, um
  orçamento de app ou sistema, ou um agente de IA.
- **Acessível e leve.**
  - Com movimento reduzido, nada se mexe: a contagem vira uma lista e a órbita fica parada.
  - Sem JavaScript, a órbita vira uma grade.
  - Foco visível, link para pular ao conteúdo e textos alternativos em todas as imagens.
  - Sem framework: o JavaScript da página tem cerca de 10 kB comprimido.
- **Honesto.** Os projetos são mostruários do próprio Patrick, e não há depoimento nem número inventado.

## Stack

- [Vite](https://vite.dev) com HTML, CSS e JavaScript puros, sem framework.
- **Fontes:**
  - [Archivo](https://fontsource.org/fonts/archivo) variável, com o eixo de largura usado em 125% nos títulos;
  - [IBM Plex Mono](https://fontsource.org/fonts/ibm-plex-mono) nas legendas e nos dados.
- Efeitos do [React Bits](https://reactbits.dev) portados para JavaScript puro: Star Border, Animated Content e
  Orbit Images.
- **Personagens:**
  - imagens e vídeos gerados no Gemini e no Leonardo AI;
  - o fundo foi recortado em Python (Pillow, NumPy, SciPy);
  - os vídeos foram convertidos com o ffmpeg para WebM VP9 com transparência e para MP4 H.264 empilhado.
- Design conduzido com a skill [impeccable](https://github.com/pbakaus/impeccable). O negócio está descrito em
  `PRODUCT.md`, o sistema visual em `DESIGN.md`, e a direção e os prompts ficam em `.impeccable/`.
- Publicado na [Vercel](https://vercel.com): cada envio para o `main` vai ao ar sozinho.

## Rodando localmente

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # gera dist/
npm run preview   # serve o build

# auditoria (erros, alt, âncoras) e capturas, com o Chrome sem janela
node tools/auditoria.mjs http://127.0.0.1:5173/ 1440 900
node tools/captura.mjs http://127.0.0.1:5173/ <pasta> 1440 900 print '#projetos' '#contato'
```

## Estrutura

```
index.html                  # a página inteira
src/
├─ site.js                  # céu, WhatsApp com mensagem pronta, órbita, contagem e personagens animados (WebM ou canvas WebGL)
├─ site.css                 # cores, fontes, seções, responsivo e movimento
└─ efeitos/
   ├─ orbita-imagens.js     # a galeria em órbita (Orbit Images)
   ├─ star-border.js        # o brilho que percorre a borda do botão principal
   └─ surgir.js             # os textos que sobem ao rolar
public/
├─ ceu/                     # o vídeo do céu (mp4 e webm, 1280×720) e o pôster
├─ agentes/                 # ÓRBITA, PULSAR, SONDA e o mascote: webp parado, webm e mp4 empilhado
├─ projetos/orbita/*.webp   # uma imagem de cada projeto (640×400)
├─ og-image.jpg             # imagem de compartilhamento (1200×630)
├─ favicon.svg              # o símbolo do ASTRO (+ PNGs de 32 e 180 px)
└─ robots.txt · sitemap.xml
tools/
├─ auditoria.mjs            # confere erros, imagens sem alt e âncoras quebradas
├─ captura.mjs              # tira prints das seções rolando a página de verdade
└─ og-image.html            # a fonte da imagem de compartilhamento
docs/screenshots/           # os prints deste README
LICENSES/react-bits.md      # a licença e os créditos dos efeitos
PRODUCT.md                  # o negócio
DESIGN.md                   # o sistema visual: cores, fontes, componentes e regras ("Missão noturna")
CONTINUAR.md                # onde o trabalho parou
```

## Origem das imagens

- **`public/ceu/`:**
  - vídeo do céu noturno gerado pelo Patrick no Gemini;
  - o loop é emendado com uma transição suave de 1 s;
  - o vídeo original não fica no repositório.
- **`public/agentes/`:**
  - personagens gerados pelo Patrick no Gemini e no Leonardo AI, a partir dos prompts de
    `.impeccable/prompts-agentes.md` e `.impeccable/prompts-animacao.md`;
  - recortados do fundo e convertidos aqui;
  - os arquivos originais não ficam no repositório.
- **`public/projetos/orbita/`:** prints dos próprios projetos do Patrick, cada um publicado no seu repositório.
- **`public/og-image.jpg`:** renderizada a partir de `tools/og-image.html`.
- **`public/favicon.svg`:** desenhado à mão; os PNGs saem dele.

## Créditos

Site e marca **ASTRO**, de **Patrick Borges**.

- Efeitos adaptados do [React Bits](https://github.com/DavidHDev/react-bits), de David Haz, sob a licença MIT +
  Commons Clause. A Orbit Images é de Dominik Koch. Os detalhes estão em `LICENSES/react-bits.md`.
- As fontes Archivo e IBM Plex Mono usam a SIL Open Font License.
