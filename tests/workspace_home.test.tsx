// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WorkspaceHome } from '../src/components/redesign/WorkspaceHome';
import type { PreviewRow } from '../src/components/redesign/PreviewData';

afterEach(cleanup);
const rows: PreviewRow[] = [{ id: 'p1', client: 'Maria Silva', cpf: '', ade: '123', bank: 'Banco exemplo', partner: '', product: 'INSS', status: 'Pendente', statusId: 's1', color: '', amount: 100, contract: 120, createdAt: '2026-11-12T12:00:00Z', active: true, paid: false, pending: true }];
describe('Página inicial orientada a tarefas', () => {
  it('busca propostas e abre o registro correto', () => {
    const openProposal = vi.fn();
    render(<WorkspaceHome rows={rows} bottlenecks={null} role="MASTER" name="Ana" navigate={vi.fn()} openProposal={openProposal}/>);
    fireEvent.click(screen.getByRole('button', { name: 'Maria Silva' }));
    expect(openProposal).toHaveBeenCalledWith('p1');
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'inexistente' } });
    expect(screen.queryByText('Maria Silva')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Limpar busca' }));
    expect(screen.getByRole('button', { name: 'Maria Silva' })).toBeTruthy();
  });
  it('não apresenta carteira recebida sem permissão para visualizar propostas', () => {
    render(<WorkspaceHome rows={rows} bottlenecks={null} role="SIMULACAO" permissions={['simulations.view']} name="Ana" navigate={vi.fn()} openProposal={vi.fn()}/>);
    expect(screen.queryByText('Maria Silva')).toBeNull();
  });
  it('mantém resumo e abertura ligados ao registro selecionado e ao filtro atual', () => {
    const openProposal = vi.fn();
    const paid: PreviewRow = {...rows[0],id:'p2',client:'João Santos',status:'Paga',active:false,pending:false,paid:true};
    render(<WorkspaceHome rows={[...rows,paid]} role="MASTER" name="Ana" navigate={vi.fn()} openProposal={openProposal}/>);
    fireEvent.click(screen.getByRole('button',{name:'Selecionar proposta de João Santos'}));
    const inspector=within(screen.getByRole('complementary',{name:'Resumo da proposta selecionada'}));
    expect(inspector.getByRole('heading',{name:'João Santos'})).toBeTruthy();
    fireEvent.click(inspector.getByRole('button',{name:'Abrir proposta'}));
    expect(openProposal).toHaveBeenLastCalledWith('p2');
    fireEvent.click(screen.getByRole('button',{name:/Com pendência/}));
    expect(inspector.queryByRole('heading',{name:'João Santos'})).toBeNull();
    expect(inspector.getByRole('heading',{name:'Maria Silva'})).toBeTruthy();
    fireEvent.click(inspector.getByRole('button',{name:'Abrir proposta'}));
    expect(openProposal).toHaveBeenLastCalledWith('p1');
  });
  it('remove os dados selecionados quando a permissão muda e conserva os atalhos permitidos', () => {
    const navigate=vi.fn();
    const {rerender}=render(<WorkspaceHome rows={rows} role="MASTER" name="Ana" navigate={navigate} openProposal={vi.fn()}/>);
    expect(screen.getByRole('heading',{name:'Maria Silva'})).toBeTruthy();
    rerender(<WorkspaceHome rows={rows} role="SIMULACAO" permissions={['simulations.view']} name="Ana" navigate={navigate} openProposal={vi.fn()}/>);
    expect(screen.queryByRole('complementary',{name:'Resumo da proposta selecionada'})).toBeNull();
    expect(screen.queryByText('Maria Silva')).toBeNull();
    expect(screen.queryByRole('button',{name:/Meus clientes/})).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:/Simular crédito/}));
    expect(navigate).toHaveBeenCalledWith('/simulacoes');
  });
  it('mantém criação e atualização nos handlers existentes e comunica falhas da carteira', () => {
    const newProposal=vi.fn(),onRefresh=vi.fn();
    render(<WorkspaceHome rows={rows} role="MASTER" name="Ana" navigate={vi.fn()} openProposal={vi.fn()} newProposal={newProposal} onRefresh={onRefresh} error="Falha ao atualizar a carteira"/>);
    expect(screen.getByRole('alert').textContent).toContain('Falha ao atualizar');
    fireEvent.click(screen.getByRole('button',{name:'Criar proposta'}));
    fireEvent.click(screen.getByRole('button',{name:'Atualizar dados'}));
    expect(newProposal).toHaveBeenCalledOnce();
    expect(onRefresh).toHaveBeenCalledOnce();
  });
});
