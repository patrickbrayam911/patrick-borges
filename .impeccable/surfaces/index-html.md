---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: "Da noite ao dia" (index.html)

- **Escopo:** página única de vendas, quarta versão. Substitui o "Estúdio de trabalho" (reprovado em 14/12/2026:
  "cara de advocacia cibernética", "muita informação"). Conteúdo, preços, links e restrições vêm de PRODUCT.md.
- **Modo:** Persuade.
- **Público:** donos de pequenos negócios no Brasil todo (não só Curitiba), quase sempre no celular.
- **Respostas do Patrick (14/12):** preço já na primeira tela; seções só de preços e como funciona (sem
  serviços, projetos, quem atende e dúvidas); sem página de Curitiba, o site é para o Brasil inteiro.
- **Fixos pelo Patrick:** fonte Archivo, fundo carvão com luz âmbar, foto chuvosa da mesa (01-capa).
- **Evitar:** títulos largos e pesados, preto com dourado solene, excesso de texto, etiquetas e efeitos.
- **Caminho de build:** code-led (esboços HTML; créditos do Higgsfield preservados).

## Revisão de 14/12 (vídeo do Patrick)

O Patrick mandou um vídeo (gerado no Gemini) de céu noturno com Via Láctea, estrelas cadentes e silhueta de
montanhas e pinheiros. Respostas dele:
- o vídeo é o fundo da primeira tela, no lugar da foto da mesa;
- a página fica noite até o fim, sem amanhecer nem dia;
- o âmbar continua nos preços e nos botões.

Os blocos abaixo valem com estas trocas:
- **Chão e céu:** o chão é #05080D (a base do vídeo) e o céu #101A26 (o meio do céu no vídeo).
- **Fechamento:** um quadro do próprio vídeo (estrela cadente sobre as montanhas, `public/ceu/ceu-fim.webp`).
- **Linha âmbar:** é o rastro da estrela cadente laranja do vídeo.
- **Acessibilidade:** botão de pausar o vídeo; com movimento reduzido, o vídeo fica parado no primeiro quadro.

- **Céu fixo (pedido do Patrick, mesmo dia):** o vídeo fica fixo atrás da página inteira e as seções são
  transparentes. Preços e passos ficam em painéis translúcidos (desfoque com borda fina). Um véu escurece o céu
  até 55% durante a leitura e clareia no fim. O quadro final em imagem foi retirado.

## Direction contract

**THESIS:** A página é um céu que amanhece. Começa na noite chuvosa da mesa do Patrick e termina no dia claro,
quando o site do cliente vai ao ar: rolar é passar da conversa à entrega. Recusa o "freelancer" de título com três
cartões, o portfólio escuro de neon e o preto com dourado de escritório.

**OWN-WORLD:** Um só céu em faixas horizontais, sem cartões nem caixas: carvão #0E0D0C (noite), azul de chuva
#15243A (horizonte, tirado da janela da foto), âmbar de tungstênio #F2A65A (a luz que nasce), lavado âmbar
#F7D9B5 (aurora) e papel de luz #EDE6DC (dia, com texto carvão). Texto claro #EDE6DC e cinza quente #A79E93 na
noite. Archivo em largura normal, peso médio, nada largo nem pesado; números tabulares nos preços. Componentes:
linhas de pacote separadas por fios, a linha do horizonte com pontos que acendem, botão âmbar.

**STORY:** No celular, a pessoa vê a mesa à noite, "Seu site, direto com quem faz.", o preço a partir de R$ 600 e
o botão do WhatsApp. Rolando, o céu clareia: os pacotes com preço na mesma linha do nome, depois os quatro passos
acendendo um a um sobre a linha do horizonte, depois o amanhecer e o dia: "Seu site no ar. Me chama no WhatsApp."

**FIRST VIEWPORT:** Celular: a foto da mesa ocupa o topo (cerca de 46% da altura, luminária em foco) e se dissolve
no carvão; abaixo, o título em Archivo 500 (até 2,6rem), uma frase de apoio, "Sites a partir de R$ 600" com o valor
em âmbar e o botão âmbar "Falar com o Patrick no WhatsApp". Desktop: a foto em tela cheia, o texto no canto
inferior esquerdo. Na chegada, a foto sai do escuro e uma linha âmbar de horizonte se desenha sob o texto
(ease-out exponencial); com movimento reduzido, tudo já aparece pronto.

**FORM:** Ciclorama passando da noite ao dia, fundido com o produto (challenger
stagecraft-theater-lighting-cyclorama-dawn, escolhido pelo Patrick no lugar da Placa da obra). Tradução nomeada: o
cobalto e o rosa do ciclorama viram azul de chuva e âmbar, porque carvão e âmbar estão fixados. seed:0cda3f70b68fde7b

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict,
DESIGN.md, and every shipping raster carrying its provenance"
