# Desenvolvimento e segurança das dependências

Use Node 22.23.4 (registrado em `.nvmrc`) e npm 10.9.2. Instale com `npm ci`;
os scripts usam o `ngtw` local resolvido pelo lockfile. O CI seleciona essas
versões e não instala `ng-tailwindcss` globalmente.

- `npm run lint`: verifica o código.
- `npm run build-ngt`: compila a biblioteca em produção.
- `npm run build`: verifica lint e compila biblioteca, CSS e demonstração.
- `npm run audit:critical`: audita incluindo dependências dev e falha quando
  houver vulnerabilidade crítica. As demais severidades continuam visíveis.

O workflow `.github/workflows/dependency-audit.yml` acompanha a segurança
separadamente do workflow `BUILD`. Ele roda nas PRs para `master` e `develop`,
sem filtro de arquivos, auditando o lockfile do candidato de merge. Pushes
nessas branches também disparam o audit quando alteram `package.json`,
`package-lock.json`, `.nvmrc` ou o próprio workflow.

Há uma execução diária às 11:17 UTC (08:17 de Brasília) sobre `master` e a
opção manual em **Actions > Dependency audit > Run workflow**. O agendamento
e a opção manual exigem o arquivo na branch padrão (`master`); o horário
agendado está sujeito a atrasos do GitHub Actions.

O job `audit-critical` executa
`npm run --silent audit:critical -- --package-lock-only --json`, incluindo
dependências dev sem instalar os pacotes do projeto. O SHA auditado aparece
no log; o relatório fica no log e no artefato `npm-audit-*` por 14 dias,
inclusive quando houver críticas. Críticas ou erros na consulta deixam esse
workflow vermelho, sem interromper o build. Mantenha `audit-critical` fora
dos checks obrigatórios das branches; não há `continue-on-error` nem
conversão de falha em sucesso.

O time acompanha os resultados em Actions e nas PRs, priorizando as correções
separadamente das entregas. Novos advisories podem aparecer sem alteração no
lockfile. Falha de rede/registry exige conferir o erro e repetir a consulta;
ausência de relatório válido não comprova zero críticas. O workflow não abre
issues nem envia mensagens externas automaticamente.

Os overrides de ferramentas mantêm Angular 19 e Tailwind 2:

| Consumidor | Versão resolvida | Motivo |
|---|---|---|
| Builders Angular | piscina 4.9.4 | Corrigir a versão fixada pelos builders |
| Angular CLI | pacote 20.0.2 | Admitir tar 7 no contrato do consumidor |
| Árvore de ferramentas | tar 7.5.24 | Eliminar todas as cópias com críticas |
| express | proxy-addr 2.0.8 | Correção compatível com a faixa do consumidor |
| launch-editor | shell-quote 1.12.0 | Correção na mesma major |
| sockjs | websocket-driver 0.8.3 | Corrigir o driver fixado na faixa 0.7 |
| Consumidores de Vite | Vite 6.4.6 | Corrigir GHSA-p4f5-76q4-ffq7 em todas as cópias, mantendo a linha 6 |

Remova cada override quando o consumidor admitir a correção nativamente e o
lockfile regenerado passar por audit, instalação limpa e builds. Tar 7.5.24
ainda tem avisos altos: zero críticas não significa zero vulnerabilidades.
Valide também servidor de desenvolvimento e WebSocket ao mudar esses consumidores.

Ao investigar um audit, compare o resultado completo com `--omit=dev`, confira
os caminhos `nodes` e a cadeia `via`. O recorte sem dev da raiz abrange este
workspace de documentação; não representa sozinho as dependências do pacote
publicado em `projects/ng-tailwind/package.json`. Uma mudança nas ferramentas
da raiz não exige publicar a biblioteca nem corrige automaticamente o Web.

Se os totais variarem entre chamadas para o mesmo lockfile, preserve os JSONs
e repita antes/depois com Node/npm iguais e caches isolados por árvore.
Use as contagens que se repetem e confira os avisos transitivos em `via`.

# Publicação

Passos para publicação de nova versão do NgTailwind:

* Criar uma conta no NPM;

* Solicitar acesso ao pacote como contribuidor;

* Após a realização destes passos, com o projeto aberto digite o seguinte comando no terminal:

  ``` npm login ```

* Com esse comando você deverá realizar o login na sua conta do NPM;

* O próximo passo é subir a versão do pacote. Para isso, vá até o diretório /project/ng-tailwind e acesse o arquivo package.json. Na chave "version" suba a versão;

* Execute o seguinte comando para realizar o build da nova versão:

  ``` npm run build-ngt ```

* Por fim, navegue até o diretório /dist/ng-tailwind e rode o seguinte comando para finalizar a publicação:

  ``` npm publish ```

# Documentação

A documentação encontra-se atualmente em desenvolvimento e pode ser acessada através do link:

``` https://ng-tailwind.tecnoelo.com.br/docs/installation ```
