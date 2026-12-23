# Publicar na Firebase usando a extensão Claude no Chrome

Roteiro para colar na extensão **Claude no Chrome**. Ele cria o segredo `FIREBASE_SERVICE_ACCOUNT` no GitHub, roda a publicação e confere o site no ar. A extensão faz a navegação e os cliques; **você** copia e cola a chave privada, porque o navegador da extensão não lê arquivos baixados e ela não deve digitar chaves.

Antes de começar, no mesmo Chrome da extensão:

- entre no **GitHub** com a conta dona do repositório `porcherm/Planejamento_Viagem`;
- entre na **Google/Firebase** com a conta dona do projeto `planejamento-viagem-app`.

## Roteiro para colar na extensão

```text
Objetivo: fazer o site https://planejamento-viagem-app.web.app publicar a versão nova da
branch main do repositório porcherm/Planejamento_Viagem, corrigindo o segredo
FIREBASE_SERVICE_ACCOUNT do GitHub Actions.

Regras:
- Eu já autorizei, nesta mensagem, gerar UMA chave privada nova da conta de serviço do
  projeto planejamento-viagem-app e criar/atualizar o segredo FIREBASE_SERVICE_ACCOUNT
  no repositório porcherm/Planejamento_Viagem. Não faça nada além disso.
- NUNCA digite, cole ou leia o conteúdo da chave. Eu faço a colagem. Também não peça a
  chave no chat nem copie o conteúdo para lugar nenhum.
- Se aparecer tela de login, senha, verificação em duas etapas ou CAPTCHA, pare e me
  peça para resolver. Continue depois que eu disser.
- Se algo não for como descrito, pare e me explique o que viu, em vez de tentar outra coisa.
- Não altere nenhuma outra configuração, segredo, papel (IAM) ou arquivo.

Passos:
1. Abra https://github.com/porcherm/Planejamento_Viagem/settings/secrets/actions
   e me diga se o segredo FIREBASE_SERVICE_ACCOUNT aparece em "Repository secrets"
   (e a data de atualização). Não precisa ver o valor.
2. Abra https://console.firebase.google.com/project/planejamento-viagem-app/settings/serviceaccounts/adminsdk
   e clique em "Gerar nova chave privada". Confirme a janela ("Gerar chave").
   O navegador vai baixar um arquivo .json. PARE AQUI e me diga:
   "Abra o .json baixado no Bloco de Notas, selecione tudo (Ctrl+A), copie (Ctrl+C) e
   me avise."
3. Quando eu avisar que copiei, abra
   https://github.com/porcherm/Planejamento_Viagem/settings/secrets/actions/new
   (ou, se o segredo já existe, clique em "Update" nele). Preencha SOMENTE o campo
   "Name" com FIREBASE_SERVICE_ACCOUNT (se for criação). Deixe o campo "Secret" para
   mim: eu colo (Ctrl+V). PARE e espere eu dizer "colei".
4. Quando eu disser "colei", clique em "Add secret" (ou "Update secret").
5. Abra https://github.com/porcherm/Planejamento_Viagem/actions, entre no fluxo
   "Publicar na Firebase", abra a execução mais recente e clique em "Re-run all jobs".
   Se o botão não existir, use "Run workflow" no ramo main. Espere terminar.
6. Me diga se passou ou falhou. Se falhou, abra o passo que falhou e me copie só as
   linhas do erro (sem nenhuma chave nem token).
7. Se passou, abra https://planejamento-viagem-app.web.app com o cache ignorado
   (Ctrl+Shift+R) e confira: aparece o cartão-postal "Viagem para Pernambuco 2027",
   os passarinhos no céu, o balão "Toque aqui e escreva um recado" (depois de clicar em
   "Clique aqui para iniciar o roteiro") e a areia texturizada na capa. Verifique
   também que https://planejamento-viagem-app.web.app/css/tema.css abre (sem erro 404).
8. Termine com um resumo curto: o que foi feito, o resultado do deploy e o que conferiu
   no site. Lembre-me de apagar o arquivo .json da pasta Downloads.
```

## Depois

- Apague o `.json` da pasta **Downloads** (e da lixeira). Ele dá acesso ao projeto.
- Dali em diante, cada merge na `main` publica sozinho. Não precisa repetir este roteiro, a não ser que a chave seja revogada.

## Se der erro

| Erro | O que significa |
| --- | --- |
| `must specify exactly one of "workload_identity_provider" or "credentials_json"` | segredo vazio, com nome errado, ou criado em Dependabot/Environments em vez de Repository secrets |
| erro de permissão (403) no passo de publicação | a conta de serviço precisa dos papéis Firebase Hosting Admin e Firebase Rules Admin em IAM |
| a extensão parou numa tela de login | entre manualmente e peça para ela continuar |

## Se o deploy der erro 403 de permissão (IAM)

Sintoma no passo "Publicar hosting e regras do banco": `Permission denied to get service [firestore.googleapis.com]`. A conta de serviço `firebase-adminsdk-fbsvc` precisa de papéis a mais. Este roteiro, para colar na extensão, concede **só** os três papéis abaixo e roda a publicação de novo.

```text
Objetivo: corrigir o erro 403 do deploy na Firebase dando 3 papéis do Google Cloud à conta
de serviço do projeto planejamento-viagem-app, e rodar a publicação de novo.

Autorização (minha, nesta mensagem): adicionar EXATAMENTE estes três papéis à conta
firebase-adminsdk-fbsvc@planejamento-viagem-app.iam.gserviceaccount.com e mais nada:
  1. Consumidor do Service Usage (roles/serviceusage.serviceUsageConsumer)
  2. Administrador do Firebase Hosting (roles/firebasehosting.admin)
  3. Administrador de regras do Firebase (roles/firebaserules.admin)

Regras:
- Não remova nem altere nenhum papel existente, nenhuma outra conta, nenhuma chave, nenhum
  segredo e nenhuma outra configuração do projeto.
- Nunca dê papéis como Proprietário, Editor ou Administrador do Firebase. Se o nome de um
  dos três papéis não aparecer, pare e me diga o que apareceu em vez de escolher outro.
- Se aparecer login, verificação em duas etapas ou CAPTCHA, pare e me peça para resolver.
- Se algo não for como descrito, pare e me explique.

Passos:
1. Abra https://console.cloud.google.com/iam-admin/iam?project=planejamento-viagem-app
   Confirme que o projeto no topo é planejamento-viagem-app.
2. Na aba "Permissões", procure a linha da conta
   firebase-adminsdk-fbsvc@planejamento-viagem-app.iam.gserviceaccount.com
   (use o filtro "firebase-adminsdk"). Me diga quais papéis ela tem hoje.
3. Clique no lápis (Editar principal) dessa linha. Clique em "Adicionar outro papel"
   três vezes e escolha, um em cada caixa, os três papéis acima (digite parte do nome
   no filtro). Antes de salvar, me mostre a lista final e espere eu confirmar com "salve".
4. Quando eu disser "salve", clique em "Salvar". Confirme que a linha mostra os papéis
   antigos mais os três novos. Espere cerca de 2 minutos para as permissões valerem.
5. Abra https://github.com/porcherm/Planejamento_Viagem/actions, entre em "Publicar na
   Firebase", abra a execução mais recente e clique em "Re-run all jobs". Espere terminar.
6. Me diga se passou ou falhou. Se falhou, copie só as linhas do erro do passo que falhou
   (sem chaves nem tokens). Se o erro for de outra permissão, NÃO adicione papéis por
   conta própria: me diga qual permissão faltou.
7. Se passou, abra https://planejamento-viagem-app.web.app (Ctrl+Shift+R) e confira que
   aparece o cartão-postal "Viagem para Pernambuco 2027" e que
   https://planejamento-viagem-app.web.app/css/tema.css abre sem erro 404.
8. Termine com um resumo curto: papéis que a conta tinha, os que foram adicionados, o
   resultado do deploy e o que viu no site.
```