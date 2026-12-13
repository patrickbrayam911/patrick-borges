# Surface brief: "Estúdio de trabalho" (index.html)

- **Escopo:** página única de vendas, nasceu como `estudio.html` (terceira versão, depois do mapa e da revista) e virou `index.html` em 13/12/2026, quando o mapa e a
  revista foram apagados. Conteúdo, preços, links e restrições vêm de PRODUCT.md.
- **Motivo:** o Patrick achou a revista "fraca", gosta de temas escuros e sérios e pediu um site feito com imagens
  geradas no Higgsfield. Escolheu "Estúdio de trabalho" (o espaço dele à noite, sem rostos, sem logotipos), em tela
  cheia e sem vídeo.
- **Modo:** Persuade.
- **Caminho de build:** code-led. As 6 cenas já existem em `public/estudio/` (prompts em
  `.impeccable/imagens-higgsfield.md`). A foto do Patrick ainda não chegou: "Quem atende" mostra um espaço marcado.

## Direction contract

**THESIS:** O site é uma visita ao estúdio do Patrick à noite: cada seção é um canto da mesma sala, em foto de tela
cheia, e o texto fica na parte escura da cena, onde a luminária não alcança. A prova de "falo direto com quem faz"
é o lugar onde o trabalho acontece. Recusa o portfólio de dev escuro com neon e brilho, o "freelancer" de título e
três cartões, e qualquer coisa de brinquedo, mapa ou revista.

**OWN-WORLD:** Carvão quente #0E0D0C como chão, papel de luz #EDE6DC para texto, cinza quente #A79E93 para texto
secundário, e um único acento: a luz de tungstênio da luminária, #F2A65A, só em preços, no botão do WhatsApp e no
foco. As fotos levam toda a cor da página; não há gradiente decorativo, vidro nem brilho. Tipo: Archivo larga
(largura 125) em peso médio nos títulos, como letreiro de filme; Archivo normal no texto. Componentes: cena em tela
cheia com texto sobre o escuro, cena presa ao fundo enquanto o texto passa, lista de serviços com fios, mostruário
de projetos com legenda, quadro de pacotes separado por fios, passos numerados, botão âmbar.

**STORY:** O visitante abre no celular e vê a mesa do Patrick à noite, com "Seu site sai desta mesa.", quem ele é
e o botão do WhatsApp. Ao rolar, passa pelos cantos do estúdio: as mãos no teclado (o que ele faz), o monitor com os
projetos (os mostruários para abrir), a proposta na mesa (quanto custa), o celular com a conversa (como funciona),
quem atende, as dúvidas, e por fim a sala vista da porta, com a cadeira virada para ele: "Me chama no WhatsApp."

**FIRST VIEWPORT:** A foto da mesa (01-capa) ocupa a tela inteira, escurecida em degradê no canto inferior
esquerdo. Ali ficam o título "Seu site sai desta mesa." em Archivo larga, grande (até 5,5rem), o texto "Sites, apps,
sistemas e automação com IA para pequenos negócios. Quem responde no WhatsApp é quem desenha e programa: eu, Patrick
Borges.", o botão âmbar "Falar com o Patrick no WhatsApp" e o link "Sites a partir de R$ 600". No topo, só o nome,
as seções e um botão de WhatsApp. Na chegada, a sala "acende": a foto sai do escuro e se assenta (brilho e escala,
ease-out exponencial, 2 s) e o título sobe por uma máscara. Ao rolar, cada cena nova acende do mesmo jeito. Nada se
move com movimento reduzido.

**FORM:** Estúdio de trabalho em fotos de tela cheia. seed: none (pinned) — "Estúdio de trabalho", "tema escuro e
sério", "imagens em tela cheia, sem vídeo" (escolha do Patrick em 13/12/2026, registrada em
`.impeccable/imagens-higgsfield.md`).

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict,
DESIGN.md, and every shipping raster carrying its provenance"
