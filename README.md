# Desenvolvimento e segurança das dependências

Use Node 22.23.4 e npm 10.9.2, com `npm ci`. O workspace usa Angular 21.2,
TypeScript 5.9.3 e Tailwind 2.2.19. A modernização está em validação.

- `npm run lint`: verifica o código.
- `npm run build-ngt`: compila a biblioteca em produção.
- `npm run css:build -- --purge`: gera CSS com Tailwind 2 e PurgeCSS 4.
- `npm run build`: verifica lint e compila biblioteca, CSS e demonstração.
- `npm run audit:critical`: bloqueia críticas, incluindo dev. Para o aceite
  de todas as severidades, verificar também `npm audit --include=dev`.

O gerador `scripts/build-css.mjs` substitui ng-tailwindcss e conserva caminhos,
conteúdo da biblioteca compilada, safelists, extratores, fontes e keyframes em
`css-build.config.cjs`. Codelyzer e os targets/configurações TSLint foram
removidos. ESLint continua sendo o lint do projeto.

Os componentes select usam os signals searchInput e dropdownPanel do
ng-select 21; imports de Inputmask e ev-date-picker usam suas entradas
públicas. O demo preserva Zone.js explicitamente. Os peers da biblioteca
passam a declarar Angular 21.2.27 e ng-select 21.8.2; não inferir suporte a
Angular 19 por ela ter sido compatível antes da migração.

| Consumidor | Override | Motivo |
|---|---|---|
| Angular CLI | pacote 22.0.2 | Cadeia corrigida de download/extração |
| Ferramentas | tar 8.1.9 | Eliminar cópias vulneráveis |
| PurgeCSS | glob 14.0.9 | Cadeia glob/minimatch corrigida; uso de glob.sync |
| sockjs | websocket-driver 0.8.3 e uuid 11.1.1 | Corrigir dependências legadas |
| express | proxy-addr 2.0.8 | Correção compatível |
| launch-editor | shell-quote 1.12.0 | Correção na mesma major |
| Build | vite 7.3.8 | Resolução compatível do tooling |
| CSS crítico | beasties 0.5.7 | Cadeia css-what corrigida |
| Consumidores v3 | http-proxy-middleware 3.0.11 | Corrigir v3 preservando v2 |
| Minificação | terser 5.51.4 | Versão corrigida |

Remover cada override quando o consumidor admitir a correção nativamente e
instalação limpa, audit e validação funcional confirmarem a nova árvore.
O builder já resolve piscina sem o override anterior. Comparar audit completo
e `--omit=dev`, caminhos nodes e cadeias via; o audit da raiz não representa
sozinho o pacote distribuído. Guardar JSONs e repetir contagens divergentes.

Esta mudança afeta a biblioteca distribuída: o Web precisa consumir a versão
corrigida. O tarball local serve para validação; não substitui a publicação
coordenada e a atualização do lockfile do consumidor. Nenhuma versão foi
incrementada ou publicada nesta etapa. O pacote compilado continua identificado
como 7.0.20 apenas para ensaio local; ele não equivale à 7.0.20 do registry.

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
