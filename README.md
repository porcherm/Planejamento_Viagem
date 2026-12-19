# Cronograma_Viagens

Planner de viagem para montar e acompanhar um roteiro dia a dia: destino, datas, paradas, restaurantes, trechos de carro, marés e mala. Funciona no navegador, sem cadastro e sem instalar nada.

Na primeira visita aparece uma viagem de exemplo, cinco dias por Carneiros, Maragogi e Santo Aleixo (PE/AL). Dá para editá-la ou começar uma viagem nova do zero.

**Site:** https://planejamento-viagem-app.web.app (também em https://porcherm.github.io/Planejamento_Viagem/)

## Como usar

### Ver e acompanhar o roteiro

- Toque nas abas para trocar de dia e numa parada para ver os detalhes.
- Marque o círculo ao lado de cada parada quando ela for feita. Os filtros mostram todas, só as pendentes ou só as feitas.
- Toque nos itens da mala que já foram guardados.
- **📋 Copiar resumo pro WhatsApp** copia o roteiro com o progresso para colar numa conversa.

### Editar a viagem ou criar outra

1. Toque em **✏️ Editar viagem**, no canto de baixo da tela, ou em **✏️ Editar ou criar outra viagem**, na capa.
2. A página vira um formulário: cada texto aparece num campo que pode ser mudado.
3. Toque em **✓ Pronto** para voltar a ver o roteiro.

Tudo é salvo sozinho no navegador, a cada letra digitada.

| O que mudar | Onde |
| --- | --- |
| Nome da viagem, primeiro dia, quem vai, hospedagem, frase da capa | Cartão **Editando a viagem**, no topo |
| Incluir um dia | Aba **➕ Dia** |
| Nome, selo de destaque, observação e maré baixa do dia | Cartão do dia |
| Mudar a ordem ou excluir um dia | **◀ Antes**, **Depois ▶** e **🗑️ Excluir dia** |
| Paradas, restaurantes e busca no Google Maps | **📍 Paradas do dia** e **➕ Adicionar parada** |
| Trechos de carro e total do dia | Cartão **🚗 Trechos de carro** |
| Itens da mala | Cartão **🎒 Mala** |
| Mapa esquemático | Cartão **🗺️ Mapa esquemático** |

Dicas:

- As datas de todos os dias saem do **Primeiro dia**. A contagem regressiva da capa também.
- **Maré baixa** é opcional. Se preenchida, o dia mostra a faixa da maré seca, de 2 h antes a 2 h depois. Sem nenhuma maré, a tabela vira **Resumo dos dias**.
- As tabelas do fim da página se montam sozinhas a partir dos dias.
- Para excluir, toque duas vezes no botão: o primeiro toque pede confirmação.
- Campo vazio não aparece no roteiro. O mapa esquemático some se ficar em branco.

### Começar de novo, salvar e compartilhar

No cartão **Editando a viagem**:

- **📄 Começar viagem nova:** abre uma viagem em branco, com um dia.
- **🌴 Ver a viagem de exemplo:** volta ao roteiro de exemplo.
- **⬇️ Salvar em arquivo:** baixa a viagem num arquivo `.json`, como cópia de segurança.
- **⬆️ Abrir arquivo:** carrega uma viagem salva assim.
- **🔗 Copiar link da viagem:** cria um link que leva a viagem inteira. Quem abrir escolhe se quer carregá-la.

Ao trocar de viagem, aparece um botão **↩️ Desfazer** por alguns segundos.

Cada navegador guarda a sua própria cópia. Para a família ver a mesma viagem, mande o link ou o arquivo. **Copiar link com marcações**, no cartão de progresso, passa só o que já foi feito.

Os links só funcionam com a página aberta pelo site. Com o arquivo aberto direto do computador, use o arquivo `.json`.

Antes de viajar, confirme as marés na tábua oficial da Marinha.

### Álbum de fotos

No topo da página, **📷 Álbum** abre os seus álbuns. As fotos ficam guardadas na Firebase, ligadas à sua conta Google, então você as vê de qualquer aparelho em que entrar. Qualquer pessoa pode entrar com a própria conta, mas cada uma vê só o que criou ou o que foi compartilhado com ela.

1. Toque em **Entrar com Google**.
2. Toque no quadrado com **+** para criar um álbum: dê um nome e escolha as fotos (ou arraste para a janela, no computador).
3. Toque num álbum para ver as fotos. Dentro dele, **+ Adicionar fotos** envia mais, e tocar numa foto abre em tela cheia, com **⬇️ Baixar** e **🗑️ Apagar**.
4. **✏️ Renomear** e **🗑️ Apagar álbum** ficam no topo do álbum. Apagar pede um segundo toque.
5. **👥 Compartilhar** (só para quem criou o álbum): digite o e-mail Google da pessoa e toque em **Adicionar pessoa**. Ela entra no site com essa conta, vê o álbum na lista (marcado com **👥 de Fulano**) e pode enviar fotos. Quem recebeu não renomeia, não apaga e não muda quem participa. Para tirar o acesso, toque em **Remover** (dois toques). Dá para compartilhar com até 20 pessoas por álbum, e **🔗 Copiar link do álbum** manda o endereço para elas abrirem.

As fotos são reduzidas antes de enviar (até 1600 px no lado maior), para caber no plano gratuito da Firebase. O álbum só funciona no site publicado: https://planejamento-viagem-app.web.app/#album

## Como abrir

Abra o site, ou clique duas vezes em `frontend/index.html`.

## Para quem vai mexer no código

HTML, CSS e TypeScript, sem servidor nem banco de dados. A viagem inteira é um objeto `Viagem`, definido em [frontend/src/domain/tipos.ts](frontend/src/domain/tipos.ts). Ele fica salvo no `localStorage` e é o mesmo formato do arquivo `.json`.

### Documentação

| Para | Leia |
| --- | --- |
| Copiar o projeto e fazer a sua própria versão, passo a passo | [docs/PERSONALIZAR.md](docs/PERSONALIZAR.md) |
| Pedir a uma IA o tema (cores, fonte, textos) da sua viagem | [docs/TEMA_PROMPT.md](docs/TEMA_PROMPT.md) |
| Entender como o código é organizado, compilado e salvo | [docs/ARQUITETURA.md](docs/ARQUITETURA.md) |
| Ver o visual, as camadas, a areia e todas as animações | [docs/DESIGN.md](docs/DESIGN.md) |

O visual todo (cores, fonte do título e texto do selo) está em [frontend/css/tema.css](frontend/css/tema.css): é o único arquivo que precisa mudar para dar outra cara ao site.

### Pastas

- `frontend/css`: visual (`estilos.css`) e tema (`tema.css`, só variáveis)
- `frontend/src/domain`: formato dos dados, regras (datas, validação) e a viagem de exemplo
- `frontend/src/ui`: telas de visualização (`tela.ts`) e de edição (`editor.ts`), cenas, álbum e recados (`recados.ts`)
- `frontend/src/app`: cliques, digitação, capa e contagem regressiva
- `frontend/src/infra`: o que fica salvo no navegador, arquivo e link
- `frontend/src/shared`: funções de apoio
- `frontend/js`: JavaScript gerado (não editar)
- `scripts`: monta a pasta `_site/` publicada na Firebase (`gerar-site.js`) e gera a textura de areia (`gerar-areia.js`)
- `docs`: documentação de personalização, arquitetura, design e roteiro de tema para IA
- `backend`: regras de segurança do banco do Álbum (`firestore.rules`)

### Como a edição funciona

Cada campo do modo edição tem um `data-e` com o caminho do dado, por exemplo `dias.0.paradas.2.titulo`. Ao digitar, `app/eventos.ts` grava o valor nesse caminho e salva. Os botões usam `data-a` (`add`, `del`, `up`, `down`) sobre o mesmo tipo de caminho.

### Álbum

- `infra/nuvem.ts`: login com Google e leitura e gravação no Cloud Firestore. O SDK da Firebase é baixado do `gstatic.com` só quando a página Álbum é aberta.
- `shared/imagem.ts`: reduz cada foto para JPEG (até 1600 px e menos de 950 KB) e gera a miniatura (480 px).
- `ui/album.ts`: a página Álbum, a janela de novo álbum e o visualizador.

No Firestore, cada álbum é um documento em `albuns`, com o nome, a capa, o total de fotos, quem criou (`criadoPor`) e os e-mails com quem foi compartilhado (`membros`). As miniaturas ficam em `albuns/{id}/fotos` e as fotos grandes em `albuns/{id}/originais`, para a grade baixar só as miniaturas.

Todo texto digitado passa por `esc()` antes de entrar no HTML. Viagens vindas de arquivo ou de link passam por `normalizar()`, que corrige ou descarta dados inválidos.

Para mudar a viagem de exemplo, edite [frontend/src/domain/exemplo.ts](frontend/src/domain/exemplo.ts). Outra opção é montar a viagem na tela, salvar em arquivo e colar o conteúdo ali.

### Depois de editar o TypeScript

Precisa do Node.js instalado.

```bash
npm install
npm run build
```

Para recompilar automaticamente a cada alteração, use `npm run watch`.

## Publicar

O site fica em dois endereços, e os dois são atualizados à mão (não há publicação automática):

- **Firebase Hosting:** https://planejamento-viagem-app.web.app
- **GitHub Pages:** https://porcherm.github.io/Planejamento_Viagem/

### Atualizar os dois sites

Depois de mudar o código:

```bash
npm run build                                       # compila o TypeScript
git add -A
git commit -m "Descreva a mudança"
git push origin main                                # código no GitHub
git subtree push --prefix frontend origin gh-pages  # GitHub Pages
npm run deploy                                      # Firebase
```

O GitHub Pages leva alguns minutos para mostrar a versão nova. A Firebase atualiza na hora. Se o navegador mostrar a versão antiga, recarregue com Ctrl+F5.

### Como a Firebase está configurada

Mesma configuração do projeto de orçamento de jardinagem: a Firebase publica a pasta `_site/`, gerada antes de cada envio. Ela leva só `index.html`, `css/` e `js/`, sem o código-fonte em TypeScript.

- `firebase.json`: publica as regras do banco (`backend/firestore.rules`) e a pasta `_site/`; roda `npm run site` antes (compila e gera a pasta) e manda os navegadores conferirem se há versão nova (`no-cache`).
- `.firebaserc`: o projeto da Firebase, `planejamento-viagem-app`.
- `scripts/gerar-site.js`: copia os arquivos do site para `_site/`.

O `npm run deploy` usa `--project default`, ou seja, sempre o projeto do `.firebaserc`. Sem isso, a CLI pode publicar no projeto marcado com `firebase use` numa pasta acima desta.

Para ver a pasta que vai ser publicada sem enviar nada: `npm run site`.

Em outro computador, instale a CLI e entre na conta antes do primeiro envio: `npm install -g firebase-tools` e `firebase login`.

A viagem de cada pessoa fica no navegador dela. Só o Álbum usa o banco (Cloud Firestore, em São Paulo) e o login com Google.

### Quem pode usar o álbum

Qualquer conta Google com e-mail verificado. Não há lista de liberados. As regras (`backend/firestore.rules`) gravam em cada álbum a conta que o criou (dono) e a lista de e-mails com quem foi compartilhado (membros):

- o **dono** vê, renomeia, compartilha e apaga o álbum e as fotos;
- os **membros** veem o álbum e podem enviar fotos, mas não apagam nada nem mudam o compartilhamento;
- qualquer outra conta não vê nada.

As regras também só aceitam imagens JPEG dentro do limite de tamanho.

### Segurança

O que protege o álbum e o site, e como foi conferido:

- **Regras do banco** (`backend/firestore.rules`): só contas com e-mail verificado; cada álbum só é lido por quem o criou ou por quem foi adicionado; membros só enviam fotos e aumentam o total em 1; só o dono apaga, renomeia e compartilha. As regras recusam campos extras, datas e autores falsos, imagens que não sejam JPEG e acima do limite de tamanho, e listas de membros acima de 20.
- **Texto da pessoa nunca vira HTML**: tudo passa por `esc()`, e imagens só entram se forem `data:image/jpeg;base64,…` válidas. Links de viagem, arquivos importados e dados do banco são normalizados antes de aparecer.
- **Cabeçalhos do site** (`firebase.json`, só na Firebase Hosting): `Content-Security-Policy` (scripts só do próprio site e da Google, sem `eval`; é por isso que o SDK da Firebase é carregado por `frontend/js/carregar-sdk.js`), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` e `Permissions-Policy`. As páginas `/__/` da Firebase, usadas no login, ficam fora desses cabeçalhos de propósito. O GitHub Pages não permite cabeçalhos, então lá só valem as proteções do código.
- **A chave `apiKey` do código não é segredo**: ela só identifica o projeto. Quem protege os dados são as regras acima. Ela está limitada aos serviços da Firebase; para endurecer mais, restrinja por endereço em Google Cloud → APIs e serviços → Credenciais → "Browser key" → Restrições de sites (`planejamento-viagem-app.web.app`, `planejamento-viagem-app.firebaseapp.com` e `porcherm.github.io`).
- **Limite conhecido**: qualquer conta Google pode criar álbuns e fotos dentro do plano gratuito. Se o uso crescer, ative o App Check na Firebase.

### Login com Google (configuração única)

Em [Authentication](https://console.firebase.google.com/project/planejamento-viagem-app/authentication) → **Vamos começar** → **Sign-in method** → **Google** → **Ativar** → escolha o e-mail de suporte → **Salvar**.

O login funciona em `planejamento-viagem-app.web.app`. Para usar o álbum também no GitHub Pages, adicione `porcherm.github.io` em Authentication → Configurações → **Domínios autorizados**.

### Limites do plano gratuito

O plano gratuito (Spark) do Firestore guarda 1 GiB, o bastante para cerca de 1.500 fotos, com 50 mil leituras e 20 mil gravações por dia.
