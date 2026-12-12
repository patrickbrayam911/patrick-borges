# Patrick Borges — página de vendas dos meus serviços

![Seu próximo passo é digital: sites, landing pages, aplicativos e softwares sob medida para pequenos e médios negócios](public/og-image.png)

Página de vendas dos meus serviços de desenvolvimento: sites, landing pages, aplicativos e softwares sob medida
para pequenos e médios negócios.
O conceito: **seu próximo passo é digital**. Uma página direta, que mostra o que eu faço, como funciona a
contratação e leva a conversa para o WhatsApp.

**Ver online:** https://patrick-borges.vercel.app

## Destaques

- **Conversão pelo WhatsApp:** todos os botões abrem a conversa com uma mensagem pronta, com
  `rel="noopener noreferrer"`, e há um botão de contato flutuante.
- **Seções pensadas para a venda:** serviços, benefícios, projetos, etapas da contratação, investimento, FAQ e contato.
- **Cartões com iluminação interativa** (SpotlightCard) e textos com degradê (GradientText), do
  [React Bits](https://github.com/DavidHDev/react-bits).
- **Movimento sob controle:** revelação ao rolar, botão para pausar as animações e respeito a
  `prefers-reduced-motion`.
- **Responsiva e acessível:** sem rolagem horizontal de 320 a 1440 px, link para pular ao conteúdo, menu mobile
  que fecha com Esc e FAQ com `<details>`.

## Stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- CSS próprio, sem framework de estilos
- Componentes do [React Bits](https://github.com/DavidHDev/react-bits)
- Vercel

## Rodando localmente

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build de produção em dist/
npm run preview   # serve o build
```

## Estrutura

```
src/
├─ App.jsx            # conteúdo, links e seções
├─ main.jsx           # montagem da aplicação
├─ styles.css         # identidade visual, layout, animações e responsividade
├─ components/        # SpotlightCard, GradientText e CardSwap (React Bits)
└─ assets/projetos/   # prints dos projetos
public/               # imagem de compartilhamento, robots.txt e sitemap.xml
```

## Créditos

Projeto de **Patrick Borges**. Os componentes do React Bits mantêm a licença original (MIT com Commons Clause),
preservada em `LICENSE.react-bits.txt`.
