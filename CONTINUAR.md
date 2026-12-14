# Onde paramos (14/12/2026)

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
