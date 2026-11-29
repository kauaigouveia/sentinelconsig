// @vitest-environment jsdom
import React from 'react';
import {afterEach,expect,it,vi} from 'vitest';
import {cleanup,fireEvent,render,screen,within} from '@testing-library/react';
import {OperationsHome} from '../src/components/redesign/OperationsHome';
import type {PreviewRow} from '../src/components/redesign/PreviewData';

afterEach(()=>{cleanup();vi.unstubAllGlobals();});
it('keeps the current financial indicators and filters reachable beside the Linear queue',async()=>{
  const fetch=vi.fn();vi.stubGlobal('fetch',fetch);
  const row:PreviewRow={id:'p1',ade:'123',client:'Cliente sintético',cpf:'',bank:'Banco exemplo',partner:'Parceiro exemplo',product:'INSS',status:'Pendente',statusId:'s1',color:'',amount:100,contract:120,createdAt:'2026-11-29T12:00:00Z',active:true,paid:false,pending:true};
  const openProposal=vi.fn();
  render(<OperationsHome rows={[row]} role="MASTER" name="Ana" navigate={vi.fn()} openProposal={openProposal} demo/>);
  expect(screen.getByRole('region',{name:'Fila de propostas'})).toBeTruthy();
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button',{name:'Indicadores e filtros'}));
  const indicators=await screen.findByRole('region',{name:'Indicadores da carteira carregada'});
  expect(within(indicators).getByText('Valor liberado').closest('article')?.textContent).toMatch(/100,00/);
  expect(screen.getByLabelText('Data inicial')).toBeTruthy();
  expect(screen.getByLabelText('Banco')).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'Fila de operação'}));
  fireEvent.click(screen.getByRole('button',{name:'Cliente sintético'}));
  expect(openProposal).toHaveBeenCalledWith('p1');
});
