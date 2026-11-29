// @vitest-environment jsdom
import React from 'react';
import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { isPublicWebsite } from '../src/lib/publicWebsite';
import { PublicWebsite } from '../src/components/marketing/PublicWebsite';

afterEach(cleanup);
it('limits the institutional site to its root and preserves operational and consent routes', () => {
  for (const host of ['sentinelconsig.com.br', 'www.sentinelconsig.com.br']) {
    expect(isPublicWebsite(host, '/')).toBe(true);
    for (const path of ['/login', '/propostas/123', '/parceiro', '/consentimento-v8', '/simulacoes']) expect(isPublicWebsite(host, path)).toBe(false);
  }
  for (const host of ['app.sentinelconsig.com.br', 'empresa.sentinelconsig.com.br', 'localhost', 'sentinelconsig.com.br.example.com']) expect(isPublicWebsite(host, '/')).toBe(false);
});
it('offers working destinations and in-page sections without invented registration endpoints', () => {
  const {container} = render(<PublicWebsite />);
  expect(screen.getByRole('link', {name:'Acessar plataforma'}).getAttribute('href')).toBe('https://app.sentinelconsig.com.br');
  expect(screen.getByRole('link', {name:'Conversar com a equipe'}).getAttribute('href')).toMatch(/^mailto:suporte@sentinelconsig.com.br/);
  for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) expect(container.querySelector(link.getAttribute('href')!)).not.toBeNull();
  expect(container.querySelectorAll('details')).toHaveLength(4);
  expect(container.querySelector('form')).toBeNull();
});
it('updates the illustrative record and its context locally', () => {
  render(<PublicWebsite />);
  fireEvent.click(screen.getByRole('button',{name:'Explorar Proposta em acompanhamento'}));
  const demo=within(screen.getByLabelText('Demonstração ilustrativa da plataforma'));
  expect(demo.getByRole('heading',{name:'Proposta em acompanhamento'})).toBeTruthy();
  expect(demo.getByText('Em análise')).toBeTruthy();
  expect(demo.queryByText('Com pendência')).toBeNull();
});
