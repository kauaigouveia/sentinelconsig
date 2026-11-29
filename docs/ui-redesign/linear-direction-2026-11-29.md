# Direção Linear — primeira entrega

Data: 29/11/2026. Branch: `codex/redesign-sentinel-novembro`.

O usuário escolheu a direção **Linear — central de operação** entre cinco estudos derivados da biblioteca Awesome DESIGN.md. Esta etapa prepara o site institucional e a tela inicial operacional. A migração individual das demais telas continua fora desta entrega.

## Resultado

- Site institucional com composição central, superfícies grafite, tipografia Inter, demonstração interativa, apresentação de recursos, fluxo operacional, perguntas frequentes e contato.
- Entrada institucional restrita à raiz dos hosts `sentinelconsig.com.br` e `www.sentinelconsig.com.br`. Domínios de empresas, `app.sentinelconsig.com.br`, links operacionais e consentimento V8 mantêm o aplicativo.
- Tela inicial substituída por uma fila com busca, filtros e resumo lateral do registro selecionado. Em telas estreitas, o resumo aparece abaixo da lista.
- Selecionar o ícone de um registro atualiza o resumo; clicar no nome ou em “Abrir proposta” usa o handler existente de detalhes.
- Totais referentes somente à carteira carregada, explicitamente identificados. Nenhuma métrica global ou SLA estimado foi introduzido.
- Navegação com permissões existentes e identidade white label mantida no cabeçalho. Preferências de tema e cores cadastradas por empresa continuam respeitadas.
- Recursos institucionais, aplicativo e consentimento carregados separadamente por importação dinâmica.

## Validação

- TypeScript: `npx tsc --noEmit`, aprovado.
- Build completo: `npm run build`, aprovado. Permanecem os avisos de tamanho de bundles existentes de PDF/Excel e BI.
- Conjunto direcionado de 67 testes: 66 aprovações na execução ampla e aprovação posterior dos oito testes de home/site após corrigir a identificação acessível da demonstração.
- O teste de busca anterior foi atualizado para localizar o botão do cliente, pois o mesmo nome agora também aparece no resumo. Novos testes verificam seleção, filtro, abertura do ID correto, remoção do resumo quando a permissão muda, callbacks de criação/atualização, isolamento dos hosts e interação da demonstração pública.
- Inspeção real das duas prévias em navegador, com larguras de desktop e estreitas. Filtro de pendências e seleção da demonstração confirmados pelo estado renderizado.
- `git diff --check`, aprovado.

Na execução operacional anterior à implementação Linear, `tests/ui_integrations_operational.test.tsx` falhou ao procurar a navegação “Áreas de integração”. O componente do Hub não foi modificado nesta etapa; a falha permanece registrada, sem alterar o teste para ocultá-la.

## Limites e publicação

As prévias usam dados fictícios e bloqueiam alterações/consultas bancárias. Não houve validação de sessão autenticada real, proposta bancária real ou envio de mensagens. A preservação dos handlers e os testes locais não equivalem a homologação completa das integrações.

Nenhum endpoint de negócio, migration, schema, credencial ou configuração de produção foi alterado. Nenhum commit, push ou deploy foi realizado.

Prévia institucional: `/site-preview.html`. Prévia operacional: `/workspace-preview.html?theme=dark`. Entradas de prévia são exclusivas do desenvolvimento e não integram o ponto de entrada de produção.
