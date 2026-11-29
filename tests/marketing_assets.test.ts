import {readFileSync} from 'node:fs';
import {expect,it} from 'vitest';

it('packages the redesigned marketing assets without dropping the commercial forms or calendar fields',()=>{
  const worker=readFileSync('marketing/cloudflare-worker.js','utf8');
  const prefix='const assets = ';
  const assets=JSON.parse(worker.split(/\r?\n/,1)[0].slice(prefix.length).replace(/;$/,''));
  const read=(path:string)=>readFileSync(path,'utf8').replace(/\r\n/g,'\n');
  const html=read('marketing/index.html');
  expect(assets['/'].body).toBe(html);
  expect(assets['/style.css'].body.replace(/\r\n/g,'\n')).toBe(read('marketing/style.css'));
  expect(html).toContain('Precisão em cada etapa.');
  for(const id of ['leadForm','leadKind','leadName','leadCompany','leadEmail','leadPhone','leadDate','leadTime','leadConsent','formMessage']) expect(html).toContain(`id="${id}"`);
  expect(html).toContain('data-open="demo"');
  expect(html).toContain('data-open="contract"');
  expect(html).toContain('/admin/agendamentos');
  expect(assets['/app.js'].body.replace(/\r\n/g,'\n')).toBe(read('marketing/app.js'));
});
