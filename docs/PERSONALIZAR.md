# Reescrever o site do seu jeito

Passo a passo para quem copiou o repositório e quer uma viagem, um visual e um cenário próprios. Faça na ordem; cada passo funciona sozinho.

Pré-requisitos: [Node.js](https://nodejs.org) e um editor de código. Para ver o site, basta abrir `frontend/index.html` no navegador, ou servir a pasta `frontend`:

```bash
cd frontend
python -m http.server 8080      # ou: py -m http.server 8080 (Windows)
# abra http://localhost:8080
```

Depois de mudar qualquer arquivo `.ts`, rode `npm install` (uma vez) e `npm run build`. Mudou só HTML ou CSS? Basta recarregar com **Ctrl+F5**.

---

## 1. Trocar a viagem

Sem programar: abra o site, toque em **✏️ Editar viagem**, mexa nos campos e toque em **✓ Pronto**. Depois, em **⬇️ Salvar em arquivo**, baixe o `.json`.

Para essa viagem ser a que abre na primeira visita de todo mundo:

1. Abra [`frontend/src/domain/exemplo.ts`](../frontend/src/domain/exemplo.ts).
2. Substitua o objeto `EXEMPLO_DADOS` pelo conteúdo do seu `.json` (o formato está em [`tipos.ts`](../frontend/src/domain/tipos.ts): `Viagem` → `Dia` → `Parada` → `Restaurante`).
3. `npm run build`.

Campos que aparecem no cabeçalho: `titulo` (subtítulo grande), `inicio`, `grupo` e `base` (as duas linhas pequenas) e `boasVindas` (frase da capa).

## 2. Trocar o tema (cores, fonte, texto do selo)

Tudo em [`frontend/css/tema.css`](../frontend/css/tema.css), que só tem variáveis comentadas.

- Quer que uma IA escolha por você? Use o roteiro de [TEMA_PROMPT.md](TEMA_PROMPT.md).
- Fonte do título: troque `--tema-fonte-titulo` **e** o `<link>` do Google Fonts no `<head>` do `index.html`.

## 3. Trocar os textos fixos do cabeçalho

Em [`frontend/index.html`](../frontend/index.html), logo depois de `<header>`:

| O que | Onde |
| --- | --- |
| Título do cartão-postal ("Viagem para Pernambuco 2027") | `<p class="placa">…</p>` |
| Linha pequena do cartão ("Cartão-postal · Brasil") | `--tema-selo-texto` em `tema.css` |
| Título da aba do navegador | `<title>` no `<head>` |
| Descrição para buscadores | `<meta name="claude:search">` no `<head>` |

## 4. Trocar o cenário

Há dois lugares com desenhos. Os dois são SVG escrito à mão, então qualquer editor (ou uma IA) consegue alterá-los.

### 4.1 Capa (tela de abertura)

No `index.html`, dentro de `<div id="capa">`, há três `<svg>` empilhados:

1. **Cenário** (o primeiro): céu, sol, nuvens, mar, barco, cabana, areia, caranguejo.
2. **Palmeiras da esquerda** (segundo `svg`).
3. **Palmeira da direita** (terceiro `svg`). Ela também é copiada para o cabeçalho (`<symbol id="palmaC">`).

Cada elemento animado tem uma classe (`.bote`, `.nuvem`, `.gaivota`, `.espuma`, `.caranguejo`...). A lista completa e o que cada uma faz está em [DESIGN.md](DESIGN.md#animações). Para trocar um elemento, desenhe o novo SVG, mantenha a classe e a animação continua funcionando.

Ideias de troca, por tipo de destino:

| Destino | Troque | Por |
| --- | --- | --- |
| Praia | coqueiros, barco, areia | (já é assim) |
| Serra | palmeiras → pinheiros; mar → vale com neblina; barco → balão | chão de grama ou neve |
| Cidade histórica | palmeiras → postes e casarões; mar → rua de pedra; gaivotas → pombos | chão de paralelepípedo |
| Deserto | palmeiras → cactos; mar → dunas | areia mais vermelha (veja 5) |

### 4.2 Cenas dos dias (faixa no topo de cada dia)

Em [`frontend/src/ui/cenas.ts`](../frontend/src/ui/cenas.ts). `CENAS` tem 5 desenhos (se a viagem passar de 5 dias, repetem). Cada um combina as peças `coqueiro()`, `barco()`, `peixe()` e o `aviao`. Troque as peças ou crie novas; rode `npm run build`.

### 4.3 Passarinhos do cabeçalho

No `index.html`, `<div class="passaros">` tem um `<svg class="ave" style="--t:…">` por ave:

| Variável | Significa |
| --- | --- |
| `--t` | altura (percentual do cabeçalho) |
| `--s` | tamanho em pixels |
| `--d` | segundos para cruzar a tela |
| `--a` | atraso (negativo = já começa no meio do caminho) |

Para mais pássaros, copie uma linha e mude esses quatro valores. Para outro animal, troque o `<path>` (a asa em "M"), o `viewBox` e mantenha a classe `ave`.

## 5. Trocar a areia (textura do chão)

A areia é um azulejo de grãos que se repete: [`scripts/gerar-areia.js`](../scripts/gerar-areia.js) gera um novo.

```bash
node scripts/gerar-areia.js grao-pattern.txt grao-uri.txt
```

- `grao-pattern.txt` é um `<pattern id="graosAreia">`: substitua o que já está dentro de `<defs>` no `<svg>` escondido do início do `<header>`. Ele é usado na capa, na onda do cabeçalho e nas cenas dos dias.
- `grao-uri.txt` é o mesmo azulejo como imagem de fundo: cole no `background-image` do `body`, no fim de `estilos.css`.

Para mudar a cor do chão (neve, terra, pedra), edite no script as cores dos grãos (`#8a6d3b` escuro, `#fffaf0` claro, `#c9a15f` médio) e, no `index.html`, os gradientes `areiaMolhada` e `areiaSeca`, no `<defs>` da capa.

## 6. Recados (balões)

O comportamento está em [`frontend/src/ui/recados.ts`](../frontend/src/ui/recados.ts):

| Constante | Efeito |
| --- | --- |
| `LIMITE_RECADOS` | quantos balões cabem (6) |
| `LIMITE_TEXTO` | caracteres por recado (140) |
| `CHAVE_RECADOS` | chave do `localStorage` onde ficam salvos |

Cada pessoa vê só os recados do próprio navegador. Para recados compartilhados entre aparelhos, o caminho é gravar a lista no Firestore, como o Álbum faz (veja [ARQUITETURA.md](ARQUITETURA.md#álbum-e-firebase)).

## 7. Álbum e Firebase (opcional)

Sem o Álbum, o site funciona normalmente, só que o botão **📷 Álbum** não terá o que mostrar. Para usá-lo com o seu projeto:

1. Crie um projeto na [Firebase](https://console.firebase.google.com) e ative **Authentication → Google** e **Firestore**.
2. Em `frontend/src/infra/nuvem.ts`, troque o objeto `FIREBASE_CONFIG` pelo do seu projeto.
3. Troque o id em `.firebaserc` e os endereços do `firebase.json` (CSP) pelo seu domínio.
4. `npm run deploy`.

Para não usar o Álbum: remova o botão `data-pagina="album"` do `index.html`.

## 8. Publicar

`npm run site` monta a pasta `_site/`. Ela pode ir para qualquer hospedagem estática: Firebase Hosting (`npm run deploy`), GitHub Pages (`git subtree push --prefix frontend origin gh-pages`), Netlify, etc. Detalhes no [README](../README.md#publicar).

## Lista de conferência

- [ ] `exemplo.ts` com a sua viagem
- [ ] `tema.css` e `<link>` da fonte
- [ ] Título do cartão-postal e `<title>`
- [ ] Cenário e cenas dos dias combinando com o destino
- [ ] `npm run build` sem erros
- [ ] Testado em celular (largura de 360 px) e em computador
- [ ] Testado com "reduzir movimento" ligado no sistema (tudo deve ficar parado e legível)
