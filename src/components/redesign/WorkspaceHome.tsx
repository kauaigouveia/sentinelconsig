import React, { useState } from 'react';
import { Calculator, FilePlus2, FileText, RefreshCw, Search, CalendarDays, CircleCheck, CircleDashed, Inbox, MessageSquare, PanelRight, X } from 'lucide-react';
import { hasPermission } from '../../lib/permissions';
import { formatCurrency } from '../../lib/utils';
import type { PreviewRow } from './PreviewData';
import type { Role } from '../../types';
import type { BottlenecksResponse } from '../../types/analytics';

interface Props {
  rows: PreviewRow[]; role?: Role; permissions?: string[]; name: string;
  navigate: (path: string) => void; openProposal: (id: string) => void; newProposal?: () => void;
  error?: string; onRefresh?: () => void; loading?: boolean;
  bottlenecks?: BottlenecksResponse | null; openStatus?: (id: string) => void; openBank?: (id: string) => void; demo?: boolean;
}
type QueueFilter = 'all' | 'active' | 'pending' | 'paid';

export function WorkspaceHome({ rows, role, permissions = [], name, navigate, openProposal, newProposal, error, onRefresh, loading }: Props) {
  const [filter, setFilter] = useState<QueueFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailVisible, setDetailVisible] = useState(true);
  const can = (permission: string) => hasPermission(role, permissions, permission);
  const canViewProposals = can('proposals.view');
  const portfolio = canViewProposals ? rows : [];
  const active = portfolio.filter(row => row.active);
  const pending = active.filter(row => row.pending);
  const paid = portfolio.filter(row => row.paid);
  const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR');
  const matching = portfolio.filter(row => {
    const matchesFilter = filter === 'all' || (filter === 'pending' ? row.active && row.pending : filter === 'paid' ? row.paid : row.active);
    return matchesFilter && `${row.client} ${row.ade} ${row.bank}`.toLocaleLowerCase('pt-BR').includes(normalizedQuery);
  }).sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
  const visible = matching.slice(0, 12);
  // Always derive the inspector from currently authorized, filtered records.
  const selected = visible.find(row => row.id === selectedId) || visible[0] || null;
  const filters: {id: QueueFilter; label: string; count: number}[] = [
    { id: 'all', label: 'Recentes', count: portfolio.length },
    { id: 'active', label: 'Em andamento', count: active.length },
    { id: 'pending', label: 'Com pendência', count: pending.length },
    { id: 'paid', label: 'Pagas', count: paid.length },
  ];
  const shortcuts = [
    { title: 'Simular crédito', detail: 'Condições para um cliente', icon: Calculator, show: can('simulations.view'), path: '/simulacoes' },
    { title: 'Meus clientes', detail: 'Cadastros e contatos', icon: FileText, show: can('clients.view'), path: '/clientes' },
    { title: 'Minhas tarefas', detail: 'Próximos passos da operação', icon: CalendarDays, show: can('tasks.view'), path: '/minha-fila' },
    { title: 'Atendimento', detail: 'Conversas da equipe', icon: MessageSquare, show: can('support.view'), path: '/central-atendimento' },
  ].filter(item => item.show);

  return <div className="sl-workspace" aria-busy={loading}>
    <header className="sl-workspace-heading">
      <div><div className="sl-breadcrumb"><Inbox size={15} aria-hidden="true"/><span>Meu espaço</span><span>/</span><span>Visão da operação</span></div><h1>Central de operação<span className="sl-heading-note">{name.split(' ')[0] || 'Equipe'}</span></h1><p>Acompanhe a fila e encontre o próximo passo.</p></div>
      <div className="sl-heading-actions"><button type="button" className="sl-button" disabled={loading || !onRefresh} onClick={onRefresh} aria-label="Atualizar dados"><RefreshCw size={15} className={loading ? 'animate-spin' : ''}/><span>{loading ? 'Atualizando' : 'Atualizar'}</span></button>{newProposal && <button type="button" className="sl-button sl-button-primary" onClick={newProposal}><FilePlus2 size={15}/>Criar proposta</button>}</div>
    </header>
    {error && <div className="sl-error" role="alert"><span>{error}</span>{onRefresh && <button type="button" onClick={onRefresh}>Tentar novamente</button>}</div>}
    {canViewProposals ? <section className="sl-queue" aria-label="Fila de propostas">
      <header className="sl-queue-toolbar"><div role="group" aria-label="Filtrar propostas">{filters.map(item => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}<span>{loading && !portfolio.length ? '…' : item.count}</span></button>)}</div><button type="button" className="sl-detail-toggle" onClick={() => setDetailVisible(current => !current)} aria-pressed={detailVisible} aria-label={detailVisible ? 'Ocultar resumo da proposta' : 'Mostrar resumo da proposta'}><PanelRight size={17}/></button></header>
      <div className="sl-queue-search"><label><Search size={16} aria-hidden="true"/><input aria-label="Buscar nas propostas recentes" placeholder="Buscar cliente, proposta ou banco…" value={query} onChange={event => setQuery(event.target.value)}/></label><span>{loading ? 'Carregando carteira' : `${matching.length} ${matching.length === 1 ? 'registro' : 'registros'}`}</span></div>
      <div className={`sl-queue-body ${detailVisible ? '' : 'sl-queue-expanded'}`}>
        <div className="sl-queue-list"><div className="sl-list-caption"><span>Proposta / cliente</span><span>Valor liberado</span></div>
          {visible.map(row => <article key={row.id} className={`sl-queue-row ${selected?.id === row.id ? 'is-selected' : ''}`}>
            <button type="button" className={`sl-select-record ${row.pending ? 'is-pending' : row.paid ? 'is-paid' : ''}`} aria-label={`Selecionar proposta de ${row.client}`} aria-pressed={selected?.id === row.id} onClick={() => { setSelectedId(row.id); setDetailVisible(true); }}>{row.paid ? <CircleCheck size={17}/> : <CircleDashed size={17}/>}</button>
            <div className="sl-record-person"><button type="button" onClick={() => openProposal(row.id)}>{row.client}</button><span>{row.ade || 'Sem número'}<span aria-hidden="true"> · </span>{row.bank}</span></div>
            <div className="sl-record-value"><strong>{row.amount === null ? '—' : formatCurrency(row.amount)}</strong><span className={row.pending ? 'sl-status-pending' : row.paid ? 'sl-status-paid' : ''}>{row.status}</span></div>
          </article>)}
          {!visible.length && <div className="sl-empty" role="status"><Inbox size={27}/><h2>{loading ? 'Carregando propostas…' : 'Nenhuma proposta encontrada'}</h2><p>{query ? 'Tente outro nome, número ou banco.' : 'Os registros desta fila aparecerão aqui.'}</p>{query && <button type="button" className="sl-button" onClick={() => setQuery('')}>Limpar busca</button>}</div>}
          <footer className="sl-list-footer">{visible.length} de {matching.length} registros desta busca<button type="button" onClick={() => navigate('/propostas')}>Todas as propostas</button></footer>
        </div>
        {detailVisible && <aside className="sl-record-inspector" aria-label="Resumo da proposta selecionada"><header><span>Proposta selecionada</span><button type="button" onClick={() => setDetailVisible(false)} aria-label="Fechar resumo da proposta"><X size={15}/></button></header>{selected ? <><div className="sl-inspector-heading"><span className="sl-inspector-avatar" aria-hidden="true">{selected.client.split(' ').filter(Boolean).map(part => part[0]).slice(0, 2).join('')}</span><h2>{selected.client}</h2><span>{selected.ade || 'Sem número de proposta'}</span></div><dl><div><dt>Situação</dt><dd>{selected.status}</dd></div><div><dt>Banco</dt><dd>{selected.bank || 'Não informado'}</dd></div><div><dt>Produto</dt><dd>{selected.product || 'Não informado'}</dd></div><div><dt>Valor liberado</dt><dd>{selected.amount === null ? '—' : formatCurrency(selected.amount)}</dd></div></dl><div className="sl-next-step"><span className="sl-eyebrow">ACOMPANHAMENTO</span><p>{selected.pending ? 'Revise as pendências e os documentos nos detalhes da proposta.' : selected.paid ? 'Consulte o histórico e os documentos desta proposta.' : 'Confira o histórico para dar continuidade à operação.'}</p></div><button type="button" className="sl-button sl-button-primary sl-open-proposal" onClick={() => openProposal(selected.id)}>Abrir proposta</button></> : <div className="sl-empty"><FileText size={24}/><p>Selecione uma proposta para consultar o resumo.</p></div>}</aside>}
      </div>
      <footer className="sl-queue-footnote">Visão da carteira carregada. Os filtros e totais se referem aos registros disponíveis neste espaço.</footer>
    </section> : <section className="sl-no-portfolio"><CircleCheck size={25}/><h2>Seu espaço está pronto.</h2><p>Escolha uma ferramenta abaixo para começar o trabalho.</p></section>}
    {!!shortcuts.length && <section className="sl-tools" aria-label="Ferramentas da operação"><header><span className="sl-eyebrow">CONTINUE O TRABALHO</span><span>Ferramentas do seu espaço</span></header><div>{shortcuts.map(item => <button type="button" key={item.path} onClick={() => navigate(item.path)}><item.icon size={18} aria-hidden="true"/><span><strong>{item.title}</strong><small>{item.detail}</small></span></button>)}</div></section>}
  </div>;
}
