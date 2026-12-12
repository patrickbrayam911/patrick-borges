import React, { useEffect, useRef, useState } from 'react';
import SpotlightCard from './components/SpotlightCard.jsx';
import GradientText from './components/GradientText.jsx';
import CardSwap, { Card } from './components/CardSwap.jsx';

import pilatesImg from './assets/projetos/pilates.jpg';
import brasaImg from './assets/projetos/brasabuguer.jpg';
import verticeImg from './assets/projetos/Vertice.jpg';
import casaFirmeImg from './assets/projetos/CasaFirme.jpg';
import aureaImg from './assets/projetos/Aurea.jpg';

const whatsapp = (message = 'Olá, Patrick! Quero conversar sobre um projeto para meu negócio.') => `https://wa.me/554187246128?text=${encodeURIComponent(message)}`;
const Arrow = () => <span aria-hidden="true">↗</span>;
function ContactLink({ children = 'Vamos tirar sua ideia do papel', className = '', message }) {
  return <a className={`button ${className}`} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">{children}<Arrow /></a>;
}

const services = [
  ['01', 'Sites que posicionam.', 'Uma presença digital à altura do seu negócio. Sites institucionais e páginas de vendas com design próprio, responsivos e objetivos.', 'Sites & landing pages', '⌘'],
  ['02', 'Apps que conectam.', 'Sua ideia na palma da mão. Aplicações pensadas para aproximar clientes, simplificar experiências e abrir novas possibilidades.', 'Aplicativos', '▣'],
  ['03', 'Software que resolve.', 'Menos tarefas repetitivas. Mais tempo para crescer. Sistemas personalizados para organizar e facilitar sua operação.', 'Sistemas sob medida', '⌁'],
];

const projects = [
  {
    // Cliente real: sem nome, sem link e com imagem anonimizada (logo e slogan borrados).
    id: 'pilates',
    name: 'Estúdio de Pilates e Fisioterapia',
    badge: 'Cliente real',
    isReal: true,
    category: 'Página de vendas',
    niche: 'Saúde & Bem-estar',
    image: pilatesImg,
    url: null,
    description: 'Página de vendas responsiva para um estúdio de pilates e fisioterapia, com animações fluidas, vídeo integrado e conversão direta para agendamentos. O nome e os dados da cliente não são divulgados.',
    highlights: ['Responsivo', 'Animações & Vídeo', 'CTA WhatsApp'],
  },
  {
    id: 'brasa-burguer',
    name: 'Brasa Burguer',
    badge: 'Mostruário',
    isReal: false,
    category: 'Página de vendas + Cardápio',
    niche: 'Gastronomia',
    image: brasaImg,
    url: 'https://patrickbrayam911.github.io/Projeto-Hamburgueria/',
    description: 'Experiência visual marcante para hamburgueria artesanal, unindo cardápio digital e vídeo sincronizado com o scroll da página.',
    highlights: ['Cardápio digital', 'Vídeo no scroll', 'Alta conversão'],
  },
  {
    id: 'vertice',
    name: 'Vértice Advocacia',
    badge: 'Mostruário',
    isReal: false,
    category: 'Página de vendas',
    niche: 'Jurídico',
    image: verticeImg,
    url: 'https://patrickbrayam911.github.io/Projeto-Advogacia/',
    description: 'Página institucional de alta autoridade para escritório de advocacia, estruturada para transmitir confiança e gerar contatos pelo WhatsApp.',
    highlights: ['Autoridade visual', 'Estrutura objetiva', 'CTA WhatsApp'],
  },
  {
    id: 'casa-firme',
    name: 'Casa Firme',
    badge: 'Mostruário',
    isReal: false,
    category: 'Página de vendas',
    niche: 'Barbearia',
    image: casaFirmeImg,
    url: 'https://patrickbrayam911.github.io/Projeto-barbeiro/',
    description: 'Página de vendas com identidade forte para barbearia, combinando vídeos dinâmicos e layout responsivo para agendamentos rápidos.',
    highlights: ['Vídeos integrados', '100% responsivo', 'Visual marcante'],
  },
  {
    id: 'aurea',
    name: 'Aurea',
    badge: 'Mostruário',
    isReal: false,
    category: 'Página de vendas',
    niche: 'Estética',
    image: aureaImg,
    url: 'https://patrickbrayam911.github.io/Projeto-Estetica/',
    description: 'Página de vendas sofisticada para clínica de estética, pensada para valorizar procedimentos e direcionar clientes ao WhatsApp.',
    highlights: ['Design elegante', 'Foco em conversão', 'CTA WhatsApp'],
  },
];

const questions = [
  ['Quanto custa um projeto?', 'Os projetos começam em R$600. O valor final depende das funcionalidades, da complexidade e do escopo. Tudo é combinado antes do início, com uma proposta clara.'],
  ['Todo projeto fica pronto em até 48 horas?', 'A entrega em até 48 horas depende do escopo acordado e do recebimento dos materiais necessários. Projetos mais complexos, como aplicativos e sistemas, podem exigir um prazo maior, definido na proposta.'],
  ['Como funcionam hospedagem e manutenção?', 'O pacote opcional de hospedagem e manutenção custa 10% do valor do projeto por mês. Em um projeto de R$600, são R$60 por mês. Não é desconto nem cobrança única. Cobertura e condições são definidas na proposta.'],
  ['Preciso contratar a manutenção?', 'Não. Hospedagem e manutenção são opcionais. Podemos combinar a entrega sem o pacote mensal e alinhar as responsabilidades de publicação e cuidados futuros.'],
  ['Ainda não tenho uma ideia completamente definida. Posso conversar?', 'Sim. Vamos entender seu negócio, seu objetivo e o que faz sentido construir primeiro. A conversa inicial é sem compromisso.'],
];

const neonColors = ['#00d4ff', '#7c3aed', '#c084fc', '#00d4ff'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const cardSwapRef = useRef(null);
  const currentProject = projects[activeProject] ?? projects[0];
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nodes = document.querySelectorAll('[data-reveal]');
    if (media.matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    nodes.forEach(node => { node.classList.add('will-reveal'); observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = event => { if (event.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus(); } };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  return <div className={motionPaused ? 'site motion-paused' : 'site'}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="header">
      <a href="#inicio" className="brand" aria-label="patrick borges, início">
        <span className="brand-wordmark">patrick <span>borges</span></span>
        <span className="brand-caption">DESENVOLVIMENTO DIGITAL</span>
      </a>
      <button id="menu-toggle" className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Fechar ×' : 'Menu ☰'}</button>
      <nav id="navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Navegação principal">
        {[['servicos', 'Soluções'], ['projetos', 'Projetos'], ['beneficios', 'Diferenciais'], ['processo', 'Como funciona'], ['faq', 'Dúvidas']].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <ContactLink className="button-small">Fale comigo</ContactLink>
      </nav>
    </header>

    <main id="conteudo">
      <section id="inicio" className="hero container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> TECNOLOGIA COM PROPÓSITO. NEGÓCIOS EM MOVIMENTO.</p>
          <h1>Seu próximo<br />passo é<br /><GradientText colors={neonColors} animationSpeed={6} className="hero-gradient">digital<span className="period">.</span></GradientText></h1>
          <p className="hero-description">Sua ideia merece mais que ficar no papel. <strong>Sites, apps e softwares sob medida</strong> para pequenos e médios negócios que querem ir além.</p>
          <ContactLink>Quero construir meu projeto</ContactLink>
          <div className="hero-notes"><span>↳ Conversa sem compromisso</span><span>Direto com o desenvolvedor</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="art-coordinate coordinate-top">PATRICK BORGES / DIGITAL ENGINEERING</span>
          <div className="art-grid" /><div className="orbital orbital-one" /><div className="orbital orbital-two" /><div className="orbital orbital-three" />
          <div className="light-beam" /><div className="core"><span>patrick<br /><span>borges</span></span></div>
          <div className="interface-panel panel-top"><div className="panel-dots"><i /><i /><i /><span>your-next-level.tsx</span></div><div className="code-line">const <b>seuNegocio</b> = {'{'}</div><div className="code-line indent">potencial: <em>'sem limites'</em>,</div><div className="code-line indent">proximoPasso: <em>'digital'</em></div><div className="code-line">{'};'}</div></div>
          <div className="interface-panel panel-bottom"><span className="panel-label">IDEIA → EXPERIÊNCIA</span><div className="chart"><i /><i /><i /><i /><i /><i /><i /></div><div className="panel-footer"><span>Feito para evoluir.</span><span className="accent">↗</span></div></div>
          <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span><span className="art-coordinate coordinate-bottom">DESIGN × CÓDIGO × ESTRATÉGIA</span>
        </div>
        <div className="hero-bottom"><a href="#servicos">EXPLORE AS POSSIBILIDADES <span>↓</span></a><button className="motion-toggle" aria-pressed={motionPaused} onClick={() => setMotionPaused(!motionPaused)}>{motionPaused ? 'Ativar animações' : 'Pausar animações'}</button><span>DO PRIMEIRO CLIQUE AO PRÓXIMO NÍVEL.</span></div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1, 2, 3].map(n => <span key={n}>IDEIAS EM CÓDIGO <i>✳</i> NEGÓCIOS EM MOVIMENTO <i>✳</i> DESIGN COM INTENÇÃO <i>✳</i> </span>)}</div></div>

      <section id="servicos" className="section container">
        <div className="section-heading" data-reveal><p className="eyebrow">01 / O QUE EU CONSTRUO</p><div className="heading-row"><h2>Seu desafio.<br /><span className="muted">A solução certa.</span></h2><p>Não é sobre estar na internet.<br />É sobre fazer a tecnologia<br />trabalhar pelo seu negócio.</p></div></div>
        <div className="services-grid">{services.map(([number, title, text, label, symbol]) => <SpotlightCard key={number} className="service-card" spotlightColor="#00d4ff" intensity={0.2} data-reveal><div className="card-top"><span className="service-icon" aria-hidden="true">{symbol}</span><span className="mono">/{number}</span></div><p className="eyebrow">{label}</p><h3>{title}</h3><p>{text}</p><a className="text-link" href={whatsapp(`Olá, Patrick! Quero saber mais sobre ${label.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">Vamos conversar <Arrow /></a></SpotlightCard>)}</div>
      </section>

      <section id="projetos" className="section container projects-section">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">02 / PORTFÓLIO & MOSTRUÁRIO</p>
          <div className="heading-row">
            <h2>Projetos que<br /><span className="accent-gradient">geram presença.</span></h2>
            <p>Projeto real entregue e páginas de mostruário<br />criadas para diferentes nichos de mercado.</p>
          </div>
        </div>
        <div className="projects-showcase" data-reveal>
          <div className="projects-info">
            <div className="projects-info-top">
              <span className={currentProject.isReal ? 'project-badge is-real' : 'project-badge'}>{currentProject.badge}</span>
              <span className="mono">{currentProject.niche} · {currentProject.category}</span>
            </div>
            <h3>{currentProject.name}</h3>
            <p className="projects-info-desc">{currentProject.description}</p>
            <div className="project-tags">
              {currentProject.highlights.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="project-actions">
              {currentProject.url ? (
                <a className="project-link" href={currentProject.url} target="_blank" rel="noopener noreferrer">
                  Ver projeto <Arrow />
                </a>
              ) : (
                <span className="project-link project-link-private">🔒 Dados da cliente preservados</span>
              )}
              <a className="project-cta" href={whatsapp(`Olá, Patrick! Vi o projeto ${currentProject.name} no seu portfólio e quero algo parecido para o meu negócio.`)} target="_blank" rel="noopener noreferrer">
                Quero um assim <Arrow />
              </a>
            </div>
            <div className="projects-controls">
              <div className="projects-nav-btns">
                <button type="button" className="swap-nav-btn" onClick={() => cardSwapRef.current?.prev()} aria-label="Projeto anterior">←</button>
                <button type="button" className="swap-nav-btn" onClick={() => cardSwapRef.current?.next()} aria-label="Próximo projeto">→</button>
              </div>
              <div className="projects-dots" role="tablist" aria-label="Selecionar projeto">
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeProject}
                    className={index === activeProject ? 'project-dot is-active' : 'project-dot'}
                    onClick={() => cardSwapRef.current?.goToIndex(index)}
                  >
                    0{index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="projects-stage">
            <CardSwap
              ref={cardSwapRef}
              width={460}
              height={340}
              cardDistance={48}
              verticalDistance={54}
              depth={85}
              skewAmount={5}
              visibleCards={4}
              delay={4500}
              autoplay={!motionPaused}
              pauseOnHover
              draggable
              onChange={setActiveProject}
            >
              {projects.map((project) => (
                <Card key={project.id} className="swap-project-card">
                  <div className="swap-card-inner">
                    <div className="swap-card-bar">
                      <span className={project.isReal ? 'project-badge is-real' : 'project-badge'}>{project.badge}</span>
                      <span className="mono swap-card-niche">{project.niche}</span>
                    </div>
                    <div className="swap-card-media">
                      <img src={project.image} alt={`Prévia do projeto ${project.name}`} draggable={false} />
                      <div className="swap-card-caption">
                        <strong>{project.name}</strong>
                        <span>{project.category}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </section>

      <section id="beneficios" className="benefits section">
        <div className="container benefits-layout"><div data-reveal><p className="eyebrow">03 / ALÉM DO CÓDIGO</p><h2>Seu negócio<br />não é genérico.<br /><span className="accent-gradient">Seu projeto<br />também não.</span></h2><p className="section-description">Sou Patrick Borges. Transformo necessidades reais em soluções digitais, com comunicação direta e atenção ao que importa para você.</p><ContactLink className="button-outline">Conheça as possibilidades</ContactLink></div>
          <div className="benefit-list">{[['01', 'Design com identidade', 'Nada de uma solução com a cara de todo mundo. Visual e experiência pensados para sua marca e seu público.'], ['02', 'Agilidade sem mistério', 'Entrega em até 48 horas, conforme o escopo acordado. Prazos e expectativas alinhados desde o começo.'], ['03', 'Contato direto. De verdade.', 'Você conversa com quem desenvolve. Menos ruído, decisões mais simples e suporte para suas dúvidas.'], ['04', 'Pronto para o dia a dia', 'Experiências responsivas, funcionais e pensadas para facilitar a vida de quem usa.']].map(([n, title, text]) => <div className="benefit-item" key={n} data-reveal><span className="mono accent">{n}</span><div><h3>{title}</h3><p>{text}</p></div><span aria-hidden="true">↗</span></div>)}</div>
        </div>
      </section>

      <section id="processo" className="section container">
        <div className="section-heading" data-reveal><p className="eyebrow">04 / DO PAPEL PARA O MUNDO</p><h2>Simples desde<br /><span className="muted">a primeira conversa.</span></h2></div>
        <div className="process-grid">{[['01', 'Você conta.', 'Conversamos sobre seu negócio, sua ideia e o problema que precisa resolver. Sem compromisso.'], ['02', 'A gente alinha.', 'Você recebe uma proposta com escopo, investimento e prazo. Tudo claro antes de começar.'], ['03', 'Eu construo.', 'Design e desenvolvimento ganham forma, com comunicação direta durante o projeto.'], ['04', 'Seu projeto no ar.', 'Entrega conforme o combinado e orientações para o próximo passo. Manutenção opcional.']].map(([n, title, text]) => <article className="process-step" key={n} data-reveal><span className="step-number">{n}<span>↗</span></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section id="investimento" className="section container offer-section">
        <div className="offer" data-reveal><div className="offer-copy"><p className="eyebrow">05 / UM PASSO POSSÍVEL</p><h2>Grande potencial.<br />Um começo<br /><span className="accent-gradient">acessível.</span></h2><p>Tecnologia sob medida para o momento do seu negócio. Comece com o essencial. Evolua com intenção.</p><div className="offer-tags"><span>✓ Design personalizado</span><span>✓ Layout responsivo</span><span>✓ Suporte direto</span></div></div><div className="pricing"><p className="eyebrow">PROJETOS A PARTIR DE</p><div className="price"><span>R$</span>600<span>,00</span></div><p className="price-note">Investimento conforme o escopo do projeto.</p><div className="maintenance"><span className="optional-label">OPCIONAL</span><h3>Hospedagem + manutenção</h3><p><strong>10% do valor do projeto por mês.</strong><br />Exemplo: projeto de R$600 = R$60/mês.</p><small>Serviço recorrente mensal. Não é desconto. Condições e cobertura definidas na proposta.</small></div><ContactLink message="Olá, Patrick! Quero um orçamento para meu projeto. Pode me ajudar?">Quero meu orçamento</ContactLink><p className="pricing-footnote">Entrega em até 48h, conforme escopo acordado.</p></div></div>
      </section>

      <section id="faq" className="section container faq-layout"><div data-reveal><p className="eyebrow">06 / SEM PONTAS SOLTAS</p><h2>Antes do<br /><span className="muted">primeiro clique.</span></h2><p className="section-description">Uma boa parceria começa com clareza.</p></div><div className="faq-list" data-reveal>{questions.map(([question, answer], i) => <details key={question}><summary><span className="mono">0{i + 1}</span><span>{question}</span><span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>

      <section id="contato" className="contact-section"><div className="container" data-reveal><p className="eyebrow"><span className="status-dot" /> SUA PRÓXIMA IDEIA COMEÇA AQUI</p><h2>Vamos fazer<br /><span>acontecer?</span><span className="contact-arrow" aria-hidden="true">↗</span></h2><div className="contact-bottom"><p>Me conte o que você tem em mente.<br />O próximo passo a gente descobre juntos.</p><ContactLink className="button-dark">Chamar Patrick no WhatsApp</ContactLink></div></div></section>
    </main>
    <footer className="footer container"><a className="brand-wordmark" href="#inicio" aria-label="Voltar ao início">patrick <span>borges</span></a><p>© {new Date().getFullYear()} Patrick Borges.<br />Design com intenção. Código com propósito.</p><a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a></footer>
    <a className="floating-whatsapp" href={whatsapp()} target="_blank" rel="noopener noreferrer" aria-label="Conversar com Patrick no WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" /><path d="M8.5 7.5c-.6 2.7 2.3 5.9 5 6.5l1.7-1.7-2-1-1 1c-1.2-.6-2-1.4-2.5-2.5l.8-.8-1-2Z" /></svg></a>
  </div>;
}
