import React, { lazy, Suspense, useState } from 'react';
import { Inbox, ChartNoAxesCombined } from 'lucide-react';
import { WorkspaceHome } from './WorkspaceHome';

const ManagementHome = lazy(() => import('../nexus/NexusHome').then(module => ({default: module.NexusHome})));

/** Keep the current management dashboard, filters and totals available alongside the new queue. */
export function OperationsHome(props: React.ComponentProps<typeof WorkspaceHome>) {
  const [view, setView] = useState<'queue' | 'management'>('queue');
  return <div className="sl-home-views">
    <div className="sl-home-switch" role="group" aria-label="Visões da página inicial">
      <button type="button" aria-pressed={view === 'queue'} onClick={() => setView('queue')}><Inbox size={15}/>Fila de operação</button>
      <button type="button" aria-pressed={view === 'management'} onClick={() => setView('management')}><ChartNoAxesCombined size={15}/>Indicadores e filtros</button>
    </div>
    {view === 'queue' ? <WorkspaceHome {...props}/> : <Suspense fallback={<p role="status">Carregando indicadores…</p>}><ManagementHome {...props}/></Suspense>}
  </div>;
}
