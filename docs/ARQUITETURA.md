# Arquitetura

Como o projeto é montado, para quem quer entender o código antes de mexer.

## Visão geral

- **Sem servidor e sem framework.** HTML, CSS e TypeScript compilado para um único `app.js`.
- **A viagem inteira é um objeto `Viagem`** ([`tipos.ts`](../frontend/src/domain/tipos.ts)). Ele fica no `localStorage` e tem o mesmo formato do arquivo `.json` exportado.
- **A tela é desenhada a partir dos dados**: `render()` monta o HTML da viagem; o modo edição troca cada texto por um campo.
- **Só o Álbum usa a nuvem** (Firebase). O resto roda 100% no navegador.

## Mapa de arquivos

```
frontend/
  index.html            página, capa (SVG), cabeçalho, defs (palmeira, grão de areia)
  css/
    estilos.css         todo o visual; lê as variáveis do tema
    tema.css            cores, fonte e texto do selo (o arquivo que você troca)
  js/
    app.js              GERADO por `npm run build` (não editar à mão)
    carregar-sdk.js     deixa a Firebase carregar sob demanda sem `eval` (CSP)
  src/
    domain/             tipos.ts, viagem.ts (regras, validação), exemplo.ts
    shared/             dom.ts (`$`, `esc`), imagem.ts (reduz fotos)
    infra/              armazenamento.ts, compartilhar.ts, nuvem.ts
    ui/                 telas e desenhos (veja abaixo)
    app/                contagem.ts (capa), eventos.ts (cliques e digitação)
    main.ts             início da página
backend/firestore.rules regras de segurança do Álbum
scripts/                gerar-site.js (pasta _site/), gerar-areia.js (textura)
docs/                   esta documentação
```

### `src/ui`

| Arquivo | O que faz |
| --- | --- |
| `tela.ts` | cabeçalho, abas dos dias, roteiro do dia, progresso |
| `editor.ts` | modo edição: campos no lugar dos textos |
| `cenas.ts` | desenhos SVG da faixa de cada dia |
| `mare.ts` | faixa da maré seca (2 h antes e depois da maré baixa) |
| `festa.ts` | chuva de conchas ao terminar um dia |
| `mala.ts`, `tabelas.ts` | mala e tabelas de resumo |
| `album.ts` | página Álbum, janela de novo álbum, visualizador |
| `recados.ts` | balões de recado do cabeçalho |
| `icones.ts` | ícones SVG pequenos |

## Compilação: um arquivo só

O [`tsconfig.json`](../tsconfig.json) usa `outFile`: o TypeScript concatena os arquivos **na ordem da lista `files`** num único `frontend/js/app.js`. Consequências:

- **Não há `import`/`export`.** Tudo vive no mesmo escopo; um arquivo usa as funções dos que vêm antes.
- **Arquivo novo = entrar na lista** de `tsconfig.json`, antes de `main.ts` (que dispara tudo).
- O `app.js` é **versionado** (a hospedagem só serve arquivos prontos). Rode `npm run build` antes de commitar.

## Dados e armazenamento

Chaves do `localStorage`:

| Chave | Conteúdo |
| --- | --- |
| `planner-viagem-v1` | o objeto `Viagem` |
| `roteiro-carneiros-v1` | ids das paradas marcadas como feitas (nome antigo mantido para não perder marcações) |
| `roteiro-carneiros-mala` | itens da mala já guardados |
| `recados-balao` | lista de recados `{ id, texto }` |

Leitura e gravação passam por `ler()` e `gravar()` ([`armazenamento.ts`](../frontend/src/infra/armazenamento.ts)), que ignoram erros (navegador sem armazenamento continua funcionando, só não lembra).

Viagens vindas de arquivo ou link passam por `normalizar()` ([`viagem.ts`](../frontend/src/domain/viagem.ts)), que corrige ou descarta dados inválidos. **Todo texto de pessoa passa por `esc()` antes de virar HTML** (ou entra por `textContent`).

## Modo edição

Cada campo tem `data-e="caminho.do.dado"` (por exemplo `dias.0.paradas.2.titulo`). Ao digitar, `app/eventos.ts` grava o valor nesse caminho e salva. Botões usam `data-a` (`add`, `del`, `up`, `down`) sobre o mesmo tipo de caminho.

## Capa e cabeçalho

- A **capa** (`#capa`) cobre a tela até o clique em "iniciar o roteiro". `app/contagem.ts` calcula os dias que faltam a partir de `viagem.inicio`.
- O **cabeçalho** tem camadas, de trás para frente: degradê do céu (`header`), passarinhos de fundo (`.passaros`, `z-index:-1`), texto e botões, cartão-postal (`.placa`), passarinhos da frente (`.passaros.frente`), balões (`.recadosLista`, `.recados`), palmeiras (`.palm`) e onda de areia (`.ondaTopo`). `header{isolation:isolate}` mantém tudo isso dentro do cabeçalho.
- O desenho da **palmeira** e o **grão de areia** ficam num `<svg>` escondido no começo do `<header>` e são reaproveitados com `<use href="#palmaC">` e `fill="url(#graosAreia)"`.

Detalhes visuais, animações e acessibilidade: [DESIGN.md](DESIGN.md).

## Álbum e Firebase

- `infra/nuvem.ts`: login com Google e leitura/gravação no Cloud Firestore. O SDK é baixado de `gstatic.com` só quando a página Álbum abre, por `carregar-sdk.js`.
- `shared/imagem.ts`: reduz cada foto para JPEG (até 1600 px e 950 KB) e gera miniatura (480 px).
- Firestore: `albuns/{id}` (nome, capa, total, `criadoPor`, `membros`), `albuns/{id}/fotos` (miniaturas) e `albuns/{id}/originais`.
- `backend/firestore.rules`: dono vê, renomeia, compartilha e apaga; membros veem e enviam fotos; ninguém mais vê nada. Só JPEG até o limite de tamanho.

A `apiKey` no código não é segredo: quem protege os dados são as regras. Mais sobre segurança no [README](../README.md#segurança).

## Publicação

`npm run site` copia `index.html`, `css/` e `js/` para `_site/` ([`gerar-site.js`](../scripts/gerar-site.js)). Essa pasta é o que a hospedagem publica. O `firebase.json` define os cabeçalhos de segurança (CSP etc.): se você adicionar uma fonte, imagem ou script de **outro domínio**, libere-o na CSP.
