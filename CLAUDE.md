# Patrick Borges — Página de vendas

## Objetivo e decisões aprovadas

Página de vendas em português para os serviços de desenvolvimento de Patrick Borges: sites, landing pages, aplicativos e softwares personalizados. Público: pequenos e médios empreendedores que desejam divulgar serviços ou produtos e melhorar sua presença digital.

- Projetos a partir de **R$ 600**; valor final conforme funcionalidades e escopo.
- Hospedagem e manutenção **opcionais**, por **10% do valor do projeto por mês**. Exemplo: projeto de R$ 600, pacote de R$ 60/mês. Não é desconto nem pagamento único.
- Entrega em **até 48 horas, conforme o escopo acordado e recebimento dos materiais**. Aplicativos e sistemas mais complexos podem exigir prazo maior, definido na proposta.
- Diferenciais: atendimento direto pelo WhatsApp sem compromisso, design personalizado e suporte.
- Conversão exclusivamente pelo WhatsApp: **+55 41 99704-4628**. Links utilizam `https://wa.me/5541997044628`, mensagem codificada e abertura segura com `rel="noopener noreferrer"`.
- Identidade visual chamativa, preto e laranja, com animações intensas.
- Cliente ainda não possui logo, fotos, portfólio ou depoimentos. Não inventar trabalhos, avaliações ou resultados.

## Implementação realizada

Aplicação React + Vite, com CSS próprio e sem backend. Estrutura aprovada e implementada:

1. Chamada principal (`inicio`).
2. Serviços (`servicos`).
3. Benefícios (`beneficios`).
4. Etapas da contratação (`processo`).
5. Investimento e oferta (`investimento`).
6. Perguntas frequentes (`faq`).
7. Contato pelo WhatsApp (`contato`).

Recursos implementados:

- Layout responsivo, navegação por âncoras e menu mobile funcional.
- Composição visual com monograma PB, elementos orbitais e painéis abstratos em CSS/SVG.
- Animações CSS, revelação ao rolar, pausa de movimento e suporte a `prefers-reduced-motion`.
- Cartões com iluminação interativa usando SpotlightCard do React Bits.
- FAQ com elementos `details`, botões de WhatsApp e contato flutuante.
- Link para pular ao conteúdo; menu fecha por navegação e tecla Escape.

## React Bits e licença

Repositório solicitado: `https://github.com/DavidHDev/react-bits.git`.

Foi clonado em `/home/borges/.openclaude/skills/react-bits`. O repositório não contém `SKILL.md`: é uma biblioteca de componentes, não uma skill pronta para invocação.

O componente SpotlightCard e seu CSS foram copiados de `src/content/Components/SpotlightCard/` para `src/components/`. A licença de origem foi preservada em `LICENSE.react-bits.txt` (MIT com Commons Clause). Consultar suas condições antes de redistribuir componentes; não presumir licença MIT irrestrita.

## Arquivos do projeto

- `package.json`: dependências e scripts `dev`, `build`, `preview`.
- `package-lock.json`: resolução das dependências instaladas.
- `index.html`: documento de entrada e metadados.
- `src/main.jsx`: montagem da aplicação e importação do CSS.
- `src/App.jsx`: conteúdo, links, seções e interações.
- `src/styles.css`: identidade visual, layout, animações e responsividade.
- `src/components/SpotlightCard.jsx`: componente React Bits.
- `src/components/SpotlightCard.css`: estilos do componente.
- `LICENSE.react-bits.txt`: licença preservada.

## Execução

No diretório do projeto:

```bash
npm install
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
```

O script `dev` define originalmente `vite --host 0.0.0.0`; o argumento adicional acima restringe o servidor ao computador local. A porta padrão de desenvolvimento é 5173, se disponível; conferir a URL exibida pelo Vite.

## Verificações realizadas

- Verificação independente inicialmente encontrou `ReferenceError: React is not defined`, causando tela vazia.
- Corrigido com importação padrão de `React` em `src/App.jsx` e `src/components/SpotlightCard.jsx`; `src/main.jsx` já possuía a importação.
- Nova verificação independente: **PASS**.
- Build de produção concluído; reexecutado para confirmação.
- Página e módulos/estilos principais responderam HTTP 200 durante execução local.
- Navegador real: página renderiza após recarga, sem erros de console ou HTTP nos testes.
- Nove links de WhatsApp conferidos: número correto, mensagem preenchida e atributos seguros.
- FAQ abre e fecha; menu mobile navega e fecha, inclusive por Escape; pausa de animações funciona.
- Sem overflow horizontal nas larguras testadas: 320, 375, 390, 768 e 1440 px.
- Inspeção visual das capturas não foi concluída pela ferramenta de verificação; não confundir checagem de dimensões com revisão visual completa.
- Não há scripts de testes automatizados, lint ou type-check configurados.
- Aviso não bloqueante do build: diretiva `"use client"` do SpotlightCard ignorada pelo Vite.

## Estado ao encerrar

Servidor de desenvolvimento encerrado a pedido do usuário. Porta `127.0.0.1:5173` confirmada fechada. Para voltar a visualizar, executar `npm run dev -- --host 127.0.0.1`.

Não houve publicação em hospedagem nem configuração de domínio ou backend. O diretório não era um repositório Git durante a implementação.
