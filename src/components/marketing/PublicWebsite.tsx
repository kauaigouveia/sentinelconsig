import React, { useEffect, useRef, useState } from 'react';
import { Calculator, Layers3, Users, ShieldCheck, Headset, ChartNoAxesCombined, Plus, Minus, CircleDashed, CircleCheck, Inbox, Search, FileText, Check } from 'lucide-react';
import './public-website.css';

const appUrl = 'https://app.sentinelconsig.com.br';
const capabilities = [
  { icon: Calculator, label: 'SIMULAÇÕES', title: 'Comece com contexto.', text: 'Organize consultas e condições de crédito dentro da jornada do cliente.' },
  { icon: Layers3, label: 'PROPOSTAS', title: 'Saiba o próximo passo.', text: 'Acompanhe etapas, documentos e pendências sem perder o histórico da operação.' },
  { icon: Users, label: 'RELACIONAMENTOS', title: 'Mantenha a equipe próxima.', text: 'Clientes, parceiros e atendimento conectados à rotina de quem faz a operação acontecer.' },
];
const questions = [
  ['Para quem é o Sentinel Consig?', 'Para equipes que precisam organizar a operação de crédito consignado, acompanhar propostas e trabalhar com clientes e parceiros em um ambiente compartilhado.'],
  ['Já tenho uma conta. Como entro?', 'Use o botão Acessar plataforma. Se a sua empresa utiliza um endereço próprio, continue entrando pelo endereço informado pelo administrador.'],
  ['Todas as integrações estão disponíveis para qualquer empresa?', 'A disponibilidade depende das integrações, permissões e configurações habilitadas para cada empresa. Confirme o escopo com a equipe antes da contratação.'],
  ['Como conheço a plataforma?', 'Envie uma mensagem pelo contato abaixo para conversar sobre sua operação e conhecer os recursos disponíveis.'],
];
const exampleRecords = [
  { id: 'documentos', title: 'Conferência de documentos', person: 'Cliente exemplo A', product: 'INSS', status: 'Com pendência', detail: 'Revise os documentos antes de continuar a proposta.', icon: FileText },
  { id: 'analise', title: 'Proposta em acompanhamento', person: 'Cliente exemplo B', product: 'CLT', status: 'Em análise', detail: 'Consulte o histórico e acompanhe a evolução desta etapa.', icon: CircleDashed },
  { id: 'historico', title: 'Histórico da operação', person: 'Cliente exemplo C', product: 'INSS', status: 'Concluída', detail: 'Mantenha o histórico e os documentos disponíveis para consulta.', icon: CircleCheck },
];

function ProductPreview() {
  const [selectedId, setSelectedId] = useState(exampleRecords[0].id);
  const selected = exampleRecords.find(record => record.id === selectedId)!;
  return <div className="sc-product-preview" aria-label="Demonstração ilustrativa da plataforma">
    <div className="sc-product-windowbar"><span><img className="sc-preview-symbol" src="/branding/sentinel-symbol-v6.png" alt="" width={18} height={18}/>Sentinel Consig</span><span>Visão ilustrativa · dados fictícios</span></div>
    <div className="sc-product-layout">
      <aside className="sc-product-sidebar"><span>Seu espaço</span><div><Inbox size={15}/>Meu dia</div><div><Layers3 size={15}/>Produção</div><div><Users size={15}/>Relacionamento</div><div><ChartNoAxesCombined size={15}/>Gestão</div><small>CONTEXTO CONECTADO</small><p>Cliente<br/>Proposta<br/>Histórico</p></aside>
      <div className="sc-product-queue"><header><span><Layers3 size={15}/>Fila de operação</span><span>Próximos passos</span></header><div className="sc-product-search"><Search size={14}/><span>Do contexto à próxima ação</span></div><div className="sc-product-records">{exampleRecords.map(record => <button key={record.id} type="button" className={selectedId === record.id ? 'is-selected' : ''} aria-label={`Explorar ${record.title}`} aria-pressed={selectedId === record.id} onClick={() => setSelectedId(record.id)}><record.icon size={17}/><span><strong>{record.title}</strong><small>{record.person}</small></span><span>{record.product}</span></button>)}</div><footer>Selecione uma etapa para explorar o contexto.</footer></div>
      <aside className="sc-product-inspector" aria-live="polite"><span className="sc-product-inspector-label">CONTEXTO DA ETAPA</span><selected.icon size={24}/><h3>{selected.title}</h3><dl><div><dt>Cliente</dt><dd>{selected.person}</dd></div><div><dt>Produto</dt><dd>{selected.product}</dd></div><div><dt>Situação</dt><dd>{selected.status}</dd></div></dl><div className="sc-product-next"><span>Próximo passo</span><p>{selected.detail}</p></div></aside>
    </div>
  </div>;
}

export function PublicWebsite() {
  const siteRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const site = siteRef.current;
    if (!site || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('sc-in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    site.querySelectorAll('.sc-site-topics, .sc-site-section-heading, .sc-site-capability-grid article, .sc-site-operation-copy, .sc-operation-flow article, .sc-site-access > div, .sc-site-faq > div, .sc-site-contact').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <div ref={siteRef} className="sc-website sc-linear-site">
    <a className="sc-site-skip" href="#site-content">Ir para o conteúdo</a>
    <header className="sc-site-header"><a className="sc-site-brand" href="/" aria-label="Sentinel Consig, início"><img className="sc-official-wordmark" src="/branding/sentinel-wordmark-dark-v6.png" alt="Sentinel Consig" width={192} height={56} draggable={false}/></a><nav aria-label="Navegação do site"><a href="#plataforma">Plataforma</a><a href="#operacao">A operação</a><a href="#duvidas">Dúvidas</a></nav><a className="sc-site-login" href={appUrl}>Acessar plataforma</a></header>
    <main id="site-content">
      <section className="sc-site-hero"><div className="sc-site-hero-copy"><p className="sc-site-eyebrow"><Layers3 size={14}/>CLAREZA PARA CADA ETAPA DO CONSIGNADO</p><h1>Precisão em cada etapa.<br/><em>Ritmo em toda a operação.</em></h1><p>Um espaço para conduzir propostas, conectar a equipe e acompanhar o que precisa acontecer. Do primeiro contato ao próximo passo.</p><div className="sc-site-actions"><a className="sc-site-primary" href="#contato">Conhecer o Sentinel</a><a className="sc-site-secondary" href="#plataforma">Explorar a plataforma</a></div></div><ProductPreview/></section>
      <div className="sc-site-topics"><span>Uma operação conectada, de ponta a ponta.</span><div><span><Calculator size={17}/>Simulações</span><span><Layers3 size={17}/>Propostas</span><span><Users size={17}/>Clientes</span><span><ChartNoAxesCombined size={17}/>Gestão</span></div></div>
      <section className="sc-site-capabilities" id="plataforma"><div className="sc-site-section-heading"><p className="sc-site-eyebrow">O CONTEXTO CERTO. NO MESMO ESPAÇO.</p><h2>A operação avança.<br/>Você mantém a visão.</h2><p>Cada etapa tem sua ferramenta. Sua equipe tem uma visão conectada do trabalho.</p></div><div className="sc-site-capability-grid">{capabilities.map(({icon: Icon,label,title,text}) => <article key={label}><div className="sc-capability-label"><Icon size={18}/><span>{label}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="sc-site-operation" id="operacao"><div className="sc-site-operation-copy"><p className="sc-site-eyebrow">DO CONTEXTO À AÇÃO</p><h2>Menos caminhos.<br/>Mais continuidade.</h2><p>Encontre o cliente, conduza a proposta e acompanhe a evolução. As informações seguem com a operação.</p><a className="sc-site-secondary" href={appUrl}>Entrar na plataforma</a></div><div className="sc-operation-flow"><div className="sc-flow-line" aria-hidden="true"/><article><span className="sc-flow-icon"><Users size={18}/></span><div><h3>Encontre o contexto</h3><p>Registros, contatos e histórico do cliente no mesmo ambiente.</p></div></article><article><span className="sc-flow-icon"><Layers3 size={18}/></span><div><h3>Conduza a operação</h3><p>Simulações, propostas e documentos conforme o acesso da sua conta.</p></div></article><article><span className="sc-flow-icon"><Check size={18}/></span><div><h3>Acompanhe o que importa</h3><p>Etapas, pendências e tarefas para dar continuidade ao atendimento.</p></div></article></div></section>
      <section className="sc-site-access"><div><ShieldCheck size={22}/><h3>Cada equipe, no seu contexto.</h3><p>Acessos por perfil e contexto por empresa ajudam a organizar quem trabalha com cada informação.</p></div><div><ChartNoAxesCombined size={22}/><h3>Visibilidade para decidir.</h3><p>Indicadores, agenda e informações financeiras apoiam o acompanhamento da operação.</p></div></section>
      <section className="sc-site-faq" id="duvidas"><div><p className="sc-site-eyebrow">ANTES DE COMEÇAR</p><h2>Vamos esclarecer.</h2></div><div>{questions.map(([question,answer]) => <details key={question}><summary>{question}<Plus size={17} className="sc-faq-plus"/><Minus size={17} className="sc-faq-minus"/></summary><p>{answer}</p></details>)}</div></section>
      <section className="sc-site-contact" id="contato"><p className="sc-site-eyebrow">O PRÓXIMO PASSO DA SUA EQUIPE</p><h2>Sua operação.<br/>Com mais direção.</h2><p>Conte como sua equipe trabalha. Vamos conversar sobre o que faz sentido para você.</p><a className="sc-site-primary" href="mailto:suporte@sentinelconsig.com.br?subject=Quero%20conhecer%20o%20Sentinel%20Consig"><Headset size={17}/>Conversar com a equipe</a></section>
    </main><footer className="sc-site-footer"><a className="sc-footer-brand" href="/" aria-label="Sentinel Consig, início"><img className="sc-official-wordmark" src="/branding/sentinel-wordmark-dark-v6.png" alt="Sentinel Consig" width={160} height={46}/></a><span>© {new Date().getFullYear()} Sentinel Consig.</span><a href={appUrl}>Acessar minha conta</a></footer>
  </div>;
}
