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

## Como abrir

Abra o site, ou clique duas vezes em `frontend/index.html`.

## Para quem vai mexer no código

HTML, CSS e TypeScript, sem servidor nem banco de dados. A viagem inteira é um objeto `Viagem`, definido em [frontend/src/domain/tipos.ts](frontend/src/domain/tipos.ts). Ele fica salvo no `localStorage` e é o mesmo formato do arquivo `.json`.

### Pastas

- `frontend/css`: visual
- `frontend/src/domain`: formato dos dados, regras (datas, validação) e a viagem de exemplo
- `frontend/src/ui`: telas de visualização (`tela.ts`) e de edição (`editor.ts`)
- `frontend/src/app`: cliques, digitação, capa e contagem regressiva
- `frontend/src/infra`: o que fica salvo no navegador, arquivo e link
- `frontend/src/shared`: funções de apoio
- `frontend/js`: JavaScript gerado (não editar)
- `scripts`: monta a pasta `_site/` publicada na Firebase

### Como a edição funciona

Cada campo do modo edição tem um `data-e` com o caminho do dado, por exemplo `dias.0.paradas.2.titulo`. Ao digitar, `app/eventos.ts` grava o valor nesse caminho e salva. Os botões usam `data-a` (`add`, `del`, `up`, `down`) sobre o mesmo tipo de caminho.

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

- `firebase.json`: publica `_site/`, roda `npm run site` antes (compila e gera a pasta) e manda os navegadores conferirem se há versão nova (`no-cache`).
- `.firebaserc`: o projeto da Firebase, `planejamento-viagem-app`.
- `scripts/gerar-site.js`: copia os arquivos do site para `_site/`.

O `npm run deploy` usa `--project default`, ou seja, sempre o projeto do `.firebaserc`. Sem isso, a CLI pode publicar no projeto marcado com `firebase use` numa pasta acima desta.

Para ver a pasta que vai ser publicada sem enviar nada: `npm run site`.

Em outro computador, instale a CLI e entre na conta antes do primeiro envio: `npm install -g firebase-tools` e `firebase login`.

A viagem de cada pessoa fica no navegador dela: a Firebase só hospeda as páginas, sem banco de dados nem login.
