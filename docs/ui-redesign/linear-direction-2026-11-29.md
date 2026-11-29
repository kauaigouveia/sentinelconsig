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

Nenhum endpoint de negócio, migration, schema, credencial ou configuração de produção foi alterado pela entrega visual. O push na main foi autorizado pelo usuário em 29/11/2026; a integração com a main atual está descrita abaixo.

Prévia institucional: `/site-preview.html`. Prévia operacional: `/workspace-preview.html?theme=dark`. Entradas de prévia são exclusivas do desenvolvimento e não integram o ponto de entrada de produção.


## Integração com a main atual e preservação de funcionalidades

A sincronização encontrou 380 commits novos em `origin/main`, até `1375d64`. Todo esse histórico foi incorporado por merge, sem reescrever a branch remota. Foram criadas referências locais `codex/backup-linear-before-main-sync-20261129` e `codex/backup-main-before-linear-20261129` para os dois estados anteriores.

- Mantida integralmente a navegação Nexus atual, incluindo menu móvel, aplicativos autorizados, aliases, permissões e preferências existentes.
- `OperationsHome` oferece a nova fila como entrada e conserva o dashboard atual em **Indicadores e filtros**, incluindo datas, banco, parceiro, convênio, valores e paginação. O dashboard é carregado apenas quando solicitado.
- O site comercial real está em `marketing/`, separado da aplicação. Seu hero e sua apresentação foram adaptados à direção Linear sem remover formulários, planos, agenda, páginas legais ou painel administrativo.
- No Worker comercial, somente os assets `/` e `/style.css` foram atualizados. Os demais assets e todo o código posterior à declaração de assets foram comparados com `origin/main` e permanecem idênticos.
- `server.ts`, `prisma/`, `package.json`, lockfile, `vercel.json`, workflows, scripts comerciais de autenticação/agenda e configurações white label foram comparados com `origin/main`: nenhuma diferença introduzida pelo redesign.
- Build da base integrada aprovado, incluindo os **83 testes obrigatórios de prebuild**. Conjunto adicional de navegação/home e empacotamento comercial aprovado após ajustar a comparação de quebras de linha Windows/Unix.
- A main atual tem diagnósticos TypeScript em código de integração e testes preexistentes. A comparação usa uma extração limpa de `origin/main` e registra os resultados fora do Git em `%LOCALAPPDATA%/SentinelConsig/linear-main-baseline-types.log` e `linear-merged-types.log`; não foram aplicadas supressões nem alteradas regras bancárias para ocultá-los.
- No navegador, confirmados o acesso aos indicadores existentes pela nova home e a abertura do formulário comercial com nome, empresa, e-mail, telefone, plano, data, horário e consentimento. Nenhum dado foi enviado.

O push Git não comprova deploy nem homologação bancária. O site comercial continua usando seu fluxo de publicação Cloudflare existente, com bindings e dados preservados.
