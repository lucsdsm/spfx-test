# SPFx Starter

Projeto inicial com SharePoint Framework 1.24.1, Heft, React e TypeScript. Inclui a web part `App` com um componente vazio para iniciar o desenvolvimento em uma página moderna do SharePoint Online.

## Desenvolvimento local

Use uma versão do Node.js compatível com o campo `engines` do `package.json`, como Node.js 24.

```sh
npm ci
npm exec -- heft trust-dev-cert
npm start
```

O comando `trust-dev-cert` prepara o certificado HTTPS local e só precisa ser executado na primeira configuração do ambiente. Mantenha `npm start` rodando durante o teste.

1. Abra uma página moderna do SharePoint Online que você tenha permissão para editar.
2. Acrescente os parâmetros abaixo à URL e recarregue a página. Se a URL já tiver parâmetros, use `&` no lugar do primeiro `?`.

   ```text
   ?loadSPFX=true&debugManifestsFile=https%3A%2F%2Flocalhost%3A4321%2Ftemp%2Fbuild%2Fmanifests.js&debug=true&noredir=true
   ```

3. Autorize o carregamento dos scripts de depuração. Se o navegador solicitar acesso à rede local, permita para que o SharePoint carregue os arquivos de `localhost`.
4. Na página, clique em **Editar**, abra o menu **+** de uma seção e adicione **App**.

A web part começa vazia. Adicione o conteúdo da aplicação em `src/webparts/app/components/App.tsx`.

O endereço da página de teste fica na URL aberta no navegador. O repositório compartilha a porta e o protocolo do servidor local em `config/serve.json`.

[Guia de depuração do SPFx em páginas modernas](https://learn.microsoft.com/sharepoint/dev/spfx/debug-modern-pages)

## Build de produção

```sh
npm run build
```

O pacote para o Catálogo de Aplicativos do SharePoint é gerado em `sharepoint/solution/spfx-test.sppkg`.

## Reutilizar a base

Renomeie a solução no `package.json`, em `config/package-solution.json` e no `.yo-rc.json`. Mantenha os nomes e IDs compartilhados entre esses arquivos consistentes. Se for publicar uma solução independente no mesmo Catálogo de Aplicativos, gere novos GUIDs para a solução, a feature e os componentes. Ao trocar o GUID da web part, atualize também o nome dos ícones correspondentes em `teams/` se mantiver a integração com o Teams. Depois, adapte ou substitua a web part em `src/webparts/app/`.
