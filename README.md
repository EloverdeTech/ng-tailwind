# Desenvolvimento e segurança das dependências

Use Node 22.23.4 (registrado em `.nvmrc`) e npm 10.9.2. Instale com `npm ci`;
os scripts usam o `ngtw` local resolvido pelo lockfile. O CI seleciona essas
versões e não instala `ng-tailwindcss` globalmente.

- `npm run lint`: verifica o código.
- `npm run build-ngt`: compila a biblioteca em produção.
- `npm run build`: verifica lint e compila biblioteca, CSS e demonstração.
- `npm run audit:critical`: audita incluindo dependências dev e falha quando
  houver vulnerabilidade crítica. As demais severidades continuam visíveis.

Os overrides de ferramentas mantêm Angular 19 e Tailwind 2:

| Consumidor | Versão resolvida | Motivo |
|---|---|---|
| Builders Angular | piscina 4.9.4 | Corrigir a versão fixada pelos builders |
| Angular CLI | pacote 20.0.2 | Admitir tar 7 no contrato do consumidor |
| Árvore de ferramentas | tar 7.5.24 | Eliminar todas as cópias com críticas |
| express | proxy-addr 2.0.8 | Correção compatível com a faixa do consumidor |
| launch-editor | shell-quote 1.12.0 | Correção na mesma major |
| sockjs | websocket-driver 0.8.3 | Corrigir o driver fixado na faixa 0.7 |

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
