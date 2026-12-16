# Onde paramos (15/12/2026) — LER ISTO PRIMEIRO

## Atualização: ASTRO publicado (no `main`, no ar na Vercel)

- **No ar:** https://patrick-borges.vercel.app
  - O `main` foi avançado até o ramo `noite-ao-dia` e enviado com o OK do Patrick.
- **Ordem da página:**
  1. herói, mais alto e sem as etiquetas flutuantes;
  2. projetos em órbita;
  3. preços;
  4. tripulação;
  5. contagem regressiva;
  6. final.
  - A faixa âmbar foi removida a pedido. O escuro do herói some antes da borda, para não ficar emenda.
- **Projetos em órbita:**
  - Componente Orbit Images do React Bits, portado para JS puro em `src/efeitos/orbita-imagens.js`, com crédito a Dominik Koch em `LICENSES/react-bits.md`.
  - São 8 projetos com 1 tela cada (`public/projetos/orbita/`): Patas & Afeto, Mundo 3D, Lumen Solar, ARAGON, Áurea, Brasa Burger, Vértice Advocacia e Casa Firme.
  - O projeto da frente acende na lista de baixo.
  - **Fora da lista:**
    - o pilates, que é de cliente real;
    - o Go Imports (AUTOMOTIVO), que o Patrick não quer usar agora.
  - As descrições dos 5 projetos novos foram resumidas dos READMEs; o Patrick pode revisar.
  - Os prints do ARAGON usam só dados de demonstração.
- **Tripulação:** os bonecos 3D foram gerados pelo Patrick no Gemini/Leonardo.
  - Ficam em `public/agentes/*.webp` (recortados) e `*.webm` (vídeos com transparência, em loop).
  - Os vídeos são trocados pelas imagens via JS (WebM no Chrome; MP4 empilhado em canvas no iPhone, Safari e Firefox), exceto com movimento reduzido.
  - O mascote não tem mais o cabo.
  - Os prompts estão em `.impeccable/prompts-agentes.md` e `.impeccable/prompts-animacao.md`.
  - O material bruto fica em `animar/`, que é ignorado pelo git.
- **Como funciona:** contagem regressiva presa na tela (T−3 a T−0), conduzida pela rolagem.
  - No T−0 o astronauta decola.
  - Sem JS ou com movimento reduzido, vira uma lista simples.
- **Final:** "Próxima missão: o seu negócio.", com o mascote flutuando ao lado.
- **Ícone da aba:** símbolo do ASTRO (planeta com anel e lua âmbar).
- **Imagens antigas removidas do `public/`:** as cenas do estúdio e os prints antigos, inclusive o do pilates. Continuam no histórico do git.
- **Personagens animados no iPhone (15/12):**
  - O WebM com transparência só aparece em navegadores baseados no Chrome.
  - Para iPhone, Safari e Firefox existe agora `public/agentes/*.mp4`: um MP4 H.264 "empilhado", com a cor em cima e a máscara embaixo, gerado do WebM com o ffmpeg (`alphaextract` + `vstack`).
  - Um canvas WebGL em `src/site.js` (`canvasEmpilhado`) junta as duas metades.
  - Se o play for recusado (modo de economia do iPhone) ou faltar WebGL, fica a imagem parada.
- **DESIGN.md escrito (16/12):** a frase-guia é "Missão noturna", escolhida pelo Patrick, e o arquivo traz as regras visuais extraídas do CSS. O complemento fica em `.impeccable/design.json`.
- **Textos dos 8 projetos aprovados pelo Patrick (16/12).**
- **README reescrito** para o ASTRO, com prints em `docs/screenshots/`.
- **Sobras removidas:** `public/patrick/`, `tools/gerar-cenas.py` e `tools/preparar-foto.py`.
- **Imagem de compartilhamento (og-image):** refeita com o céu, a marca ASTRO, o título e o mascote acenando. A fonte é `tools/og-image.html`, e as meta tags usam `og-image.jpg?v=2` para furar o cache das redes.
- **Pendências:** nenhuma em aberto. Ideias novas entram seguindo o `DESIGN.md`.

## Antes disso (14/12/2026, noite)

## Atualização: o site virou ASTRO (salvo em commit no ramo `noite-ao-dia`, NÃO enviado)

- **Marca:** o site agora se chama **ASTRO**.
  - Símbolo de planeta com órbita no topo.
  - O Patrick continua sendo quem atende ("quem responde sou eu, Patrick"; as mensagens do WhatsApp começam com "Olá, Patrick!").
  - Rodapé: "© ASTRO, por Patrick Borges".
- **Título:** "Do primeiro contato ao lançamento, comigo."
  - Fonte larga (Archivo, `font-stretch` 125%), grande.
  - Animação palavra por palavra (sobe do desfoque); "lançamento" acende em âmbar.
- **Vídeo do céu:** a 60% da velocidade (`playbackRate` 0.6).
- **Fonte de dados/legendas:** IBM Plex Mono (`@fontsource/ibm-plex-mono`).
- **Ordem da página:**
  1. herói;
  2. faixa infinita;
  3. vitrine (janela 3D);
  4. preços;
  5. tripulação;
  6. como funciona;
  7. final.
- **Preços:** "painel de embarque", com as colunas Missão, Investimento, O que vai a bordo e Embarque.
  - Os valores e os textos dos pacotes não mudaram.
  - Ao passar o mouse, um rastro âmbar corre pela linha.
- **Tripulação (seção nova):** os agentes de IA aparecem como astronautas.
  - Os três são reais, escolhidos pelo Patrick:
    - **ÓRBITA**: atendimento no WhatsApp;
    - **PULSAR**: agendamento;
    - **SONDA**: relatórios e planilhas.
  - Não inventar outros agentes.
  - Cada um tem um capacete desenhado em SVG, com a ferramenta no visor.
  - Um astronauta flutua na seção.
- **Como funciona:** cards T−3, T−2, T−1 e T−0, com o último aceso.
  - O Patrick **reprovou** a trajetória com cometa animado e prefere cards.
- **Animações inspiradas no wuzi.com.br** (só a ideia do movimento, sem copiar o visual):
  - o topo vira uma cápsula de vidro ao rolar;
  - etiquetas âmbar flutuantes com cursor no herói;
  - faixa âmbar inclinada e infinita com os serviços;
  - janela de navegador 3D que se endireita ao rolar, com um site de exemplo do "Café Aurora", marcado como **exemplo ilustrativo**;
  - astronauta à deriva.
- **Textos novos para o Patrick conferir:**
  - as etiquetas ("Preço fechado antes de começar", "Você fala direto com quem faz");
  - "Sob medida, não modelo pronto.";
  - as descrições dos agentes.
- **Pendências:**
  - o Patrick aprovar tudo isso;
  - **push só com o OK do Patrick**, porque o `main` publica na Vercel na hora.
- **Não entram no git:** os vídeos originais `gemini_generated_video_bc64ea4c.mp4`, `video1.mp4` e `video2.mp4`, que ficam só na pasta.

## Antes disso (14/12/2026, fim do dia)

## Atualização: "Da noite ao dia"

- **No ramo `noite-ao-dia`:**
  - a página nova foi feita com a skill impeccable;
  - está sem commit e não foi enviada ao GitHub.
- **Respostas do Patrick:**
  - o preço aparece já na primeira tela;
  - só há as seções de preços e de como funciona;
  - o site é para o Brasil todo, sem página de Curitiba.
- **Direção escolhida:** "Da noite ao dia".
  - O céu vai da foto chuvosa à noite, passa pelo azul de chuva e pelo amanhecer âmbar e chega ao dia claro.
  - A direção está registrada em `.impeccable/surfaces/index-html.md`.
- **Depois, o vídeo do Patrick** (`gemini_generated_video_bc64ea4c.mp4`, na raiz do repositório):
  - o vídeo virou o fundo da primeira tela (`public/ceu/`: mp4, webm, pôster e o quadro final);
  - a página fica noite até o fim;
  - o âmbar continua nos preços e nos botões;
  - o vídeo original não entra no commit;
  - depois ele gerou `video1.mp4` e `video2.mp4`, mais nítidos (o Gemini só entrega 1280×720 deitado);
  - o site usa o `video1`, com loop emendado por uma transição suave de 1 s;
  - o `video2` é a alternativa;
  - nenhum dos vídeos originais entra no commit.
- **React Bits** (escolhas do Patrick: Star Border e o surgir ao rolar):
  - os dois foram portados para JavaScript puro em `src/efeitos/`;
  - a licença está em `LICENSES/react-bits.md`;
  - o `vite.config.js` mantém o aviso no build;
  - Blur Text, Spotlight e Click Spark foram oferecidos e ficaram de fora.
  - o vídeo fica fixo atrás da página inteira, com painéis translúcidos nos preços e nos passos.
- **Revisão final:** foi feita e as correções foram aplicadas.
  - Fica opcional uma foto da mesa de dia para a seção final, que gastaria créditos do Higgsfield.
- **Próximo passo:**
  - o Patrick aprova a página;
  - depois vem o DESIGN.md (documenter da impeccable);
  - por fim, o commit no ramo.
- **Arquivos:**
  - os arquivos antigos `src/estudio.css` e `estudio.js` foram apagados;
  - o código novo está em `src/site.css` e `src/site.js`.

---

# Situação anterior (14/12/2026)

Este documento serve para retomar o site principal do Patrick em outra sessão.

## Situação

- Este repositório (`patrick-borges`) é o do site que está no ar em https://patrick-borges.vercel.app.
- No `main` local está o **estúdio escuro**, 11 commits à frente do GitHub e **ainda não enviado**.
- Enviar o `main` publica na hora pela Vercel. Só enviar com o OK do Patrick.
- No ar continua o site antigo em React, que está no histórico do git a partir do commit `bef6b73`.

## O que o Patrick achou do estúdio escuro

- **Gostou só de três coisas:**
  - a fonte Archivo;
  - as cores: fundo carvão e luz âmbar;
  - a foto chuvosa da capa (`public/estudio/01-capa.jpg`).
- **O resto:** "está faltando coisas para se tornar interessante" e "está com cara de advocacia cibernética".
- **A tentativa com React Bits foi reprovada:**
  - era a capa com raios de luz e o título se digitando, mais os serviços em cartões iluminados;
  - ele disse "tem muita informação, a página tem que ser direta com o usuário";
  - foi descartada em 14/12 e o ramo foi apagado.

## Próxima rodada: refazer com a skill impeccable

O que a página precisa ter:

- **Ser direta:** pouca informação por tela, uma ideia por seção e o WhatsApp sempre fácil de achar.
- **Manter** a fonte Archivo, as cores e a foto chuvosa.
- **Evitar a cara de escritório de advocacia:**
  - preto com dourado solene;
  - fotos escuras de mesa, papel e caneta;
  - títulos largos e pesados.
- **Evitar excesso:** de texto, de etiquetas e de efeitos.
- **Referências que ele mandou:**
  - https://agenciadeia.tech/: a que mais se parece com o que ele quer. Fundo preto puro, frases curtas, cartões simples e um preço claro.
  - https://ia-automacao.com/locais/curitiba/: a ideia de ter uma página só para Curitiba, para o Google.
  - https://intelecta.digital/: as seções "Para quem é" e as perguntas frequentes. O visual cinza não serve.
- **React Bits** (https://github.com/DavidHDev/react-bits): pode ser usado com moderação, um efeito onde fizer sentido.
  - É feito para React; o site hoje é HTML puro.
  - A licença é MIT com Commons Clause: o aviso de copyright vai junto com o código copiado.
- **Como trabalhar:**
  - rodar a skill impeccable (`context` e depois `new-work`);
  - mostrar a direção antes de construir;
  - o Patrick aprova cada passo antes do seguinte.

## O que pode ser reaproveitado

- **Imagens:**
  - `public/estudio/`: as cenas. A `06-contato.jpg` é Curitiba à noite, foto do Pexels creditada no README.
  - `public/patrick/`: a foto dele, com o fundo já tirado.
  - `public/projetos/`: os prints dos mostruários. O de pilates está anonimizado.
- **Conteúdo** (`index.html`):
  - os serviços;
  - os preços: Essencial, Profissional e Premium 3D;
  - os passos e as dúvidas;
  - os links do WhatsApp com mensagem pronta (`data-wa`).
- **Itens para Google e compartilhamento:**
  - o endereço canônico;
  - a `og-image.jpg`;
  - o `robots.txt` e o `sitemap.xml`;
  - o ícone preto e dourado.
- **`tools/`:**
  - `captura.mjs` fotografa a página rolando de verdade;
  - `auditoria.mjs` confere erros, links, WhatsApp e acessibilidade;
  - `gerar-cenas.py` gera os WebP;
  - `preparar-foto.py` tira o fundo da foto;
  - `og-image.html` gera a imagem de compartilhamento.

## Para ver

```bash
npm install          # node_modules foi apagado para não pesar no OneDrive
npm run dev          # abre em http://127.0.0.1:5173
node tools/captura.mjs http://127.0.0.1:5173/ <pasta> 1440 900 desk '#inicio@0'
node tools/auditoria.mjs http://127.0.0.1:5173/ 390 844
```

## Limpeza feita em 14/12

- **Pasta `patrick-borges-site`:** apagada. Todo o histórico dela está aqui, no merge `fa4a2e9`. Se a pasta vazia
  ainda aparecer, pode apagar.
- **Apagados:** o `node_modules`, o `dist`, as capturas de teste e o ramo `react-bits`.

## Fora do site

- **Higgsfield:** a foto de referência do Patrick ficou na conta dele (mídia `1d52f452…`) e pode ser apagada lá.
  Restam 10 créditos.
