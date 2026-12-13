# Surface brief: página inicial (index.html)

- **Escopo:** página única de vendas, `index.html`.
- **Modo:** Persuade.
- **Público:** dono de pequeno negócio, no celular, vindo de link no WhatsApp, Instagram, indicação ou Google.
- **Trabalho:** entender em segundos que fala direto com o Patrick, o que ele faz e quanto custa, e chamar no
  WhatsApp.
- **Prova:** 8 mostruários no ar (marcas fictícias), o Mundo 3D e um cliente real anonimizado. A foto do Patrick
  ainda vai chegar; até lá, monograma no lugar.
- **Restrições:** ver PRODUCT.md (preços aprovados, WhatsApp, privacidade da cliente real, sem depoimentos nem
  números inventados).
- **Caminho de build:** code-led (sem gerador de imagem nativo; não salvo como padrão).
- **Decisões em aberto:** foto do Patrick; nome do repositório e hospedagem.

## Direction contract

**THESIS:** O site é um mapa da cidade, e o Patrick é um pino que você pode tocar: "coloco o seu negócio no mapa, e
você fala direto comigo". Recusa o padrão da categoria: o portfólio de dev em fundo escuro com neon, código e
ícones de tecnologia, e o "freelancer" de título, botão e três cartões de preço.

**OWN-WORLD:** Cartografia urbana moderna em dia claro: terra cinza-esverdeado #EEF1EB, quadras #E3E8E0, ruas brancas
com contorno #D3D9CF, água #A6D0EE, parques #C8E4B8, tinta azul-noite #0F1B2D. A cor de ação é o azul-placa #1E46E6 (o
pino "p", a rota e os botões); o amarelo de faixa #FFC738 aparece só em marcações. Componentes: pino "p", cartão de
lugar (folha branca flutuante sobre o mapa), linha de rota com paradas, placa de rua azul com borda branca interna e
setas de saída, legenda de mapa, rótulos de bairro em caixa-alta espaçada. Fonte: Overpass (letra de placa de
rodovia), pesada nos títulos e regular no texto.

**STORY:** O visitante chega pelo celular, vê o mapa aproximar até o pino do Patrick e entende que é uma pessoa real
em Curitiba que faz sites, apps, sistemas e IA e responde direto. Ele lê a legenda do que o Patrick faz, passeia
pelos pinos dos projetos (mostruários rotulados como fictícios), encontra os preços numa placa de rua, segue a rota
de como funciona e chega ao destino: chamar no WhatsApp.

**FIRST VIEWPORT:** Mapa em tela cheia sob tudo. No topo, o título "Coloco o seu negócio no mapa." em Overpass
800 com "E falo direto com você." logo abaixo. No centro, o pino "p" azul-placa sobre o mapa, com um rótulo de
bairro e o ponto "você está aqui" ligado a ele por uma rota curta. Na base (celular) ou flutuando ao lado do pino
(computador), o cartão de lugar: foto ou monograma, "Patrick Borges", "Sites, apps, sistemas e IA · Curitiba, PR",
"Atendimento direto comigo, sem agência", e os botões "Chamar no WhatsApp" (primário) e "Ver preços". Na chegada,
o mapa aproxima até o pino (ease-out exponencial, cerca de 1,2 s) e o cartão sobe; sem movimento quando o sistema
pede movimento reduzido.

**FORM:** Mapa da cidade, posição 2 da terceira mão (moderna), escolhido pelo Patrick depois de duas novas
rodadas recusadas e de ele pedir "moderno e atual, sério e profissional, com impacto visual".
seed: none (unavailable)

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
