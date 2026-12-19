# Criar o tema da sua viagem com uma IA

O visual do site (cores, fonte do título, texto do cartão-postal) fica todo em **um arquivo**: [`frontend/css/tema.css`](../frontend/css/tema.css). Ele só tem variáveis, então uma IA consegue escrevê-lo inteiro a partir da descrição da sua viagem.

Este guia traz um **roteiro pronto**: você copia o texto da seção 2, troca o que estiver entre `[COLCHETES]` pelos dados da sua viagem, cola numa IA (Claude, ChatGPT, Gemini...) e cola a resposta no projeto.

---

## 1. Antes de começar

Tenha à mão:

- **Destino e clima**: praia tropical, serra no inverno, cidade histórica, deserto, floresta...
- **Época do ano** e o horário do dia que mais combina (amanhecer, pôr do sol, noite).
- **Quem vai** e o clima da viagem: família, romântica, aventura, relax.
- **Cores que você gosta ou quer evitar** (opcional).

O que o tema controla: céu do cabeçalho, cores de botões, títulos e abas, cartão-postal (papel, borda, selo, fonte), areia/fundo da página, foco e destaques.

O que o tema **não** controla: os desenhos (cenário da capa, coqueiros, barco, passarinhos). Eles são SVG dentro do `index.html` e do `cenas.ts`. Para trocá-los, veja [PERSONALIZAR.md](PERSONALIZAR.md#4-trocar-o-cenário).

---

## 2. O roteiro para colar na IA

Copie tudo dentro do bloco abaixo.

````text
Você é diretor de arte de um site de planejamento de viagem. Preciso do TEMA VISUAL
da minha viagem. Responda só com o que peço, no formato pedido.

## Minha viagem
- Destino: [CIDADE/REGIÃO, PAÍS]
- Tipo de lugar e clima: [ex.: praia tropical quente / serra fria com neblina / cidade histórica de pedra]
- Época: [mês e ano] — horário que mais combina com a viagem: [amanhecer / meio-dia / pôr do sol / noite]
- Quem vai e o clima da viagem: [ex.: família com crianças, tranquila / casal, romântica / amigos, aventura]
- Cores que eu gosto: [opcional]. Cores que quero evitar: [opcional].
- Nome do site/título do cartão: [ex.: "Viagem para Gramado 2027"]
- Idioma: português do Brasil

## O que o site tem (para você entender onde cada cor aparece)
Cabeçalho com um céu em degradê, um cartão-postal de correio aéreo (papel claro, borda
listrada em duas cores, selo e carimbo, título em fonte decorativa), balões de recado
brancos, botões arredondados, abas de dias, cartões brancos sobre um fundo de "areia".
Uma faixa de mar/progresso e uma onda de areia fecham o cabeçalho.

## Entrega 1: o arquivo frontend/css/tema.css COMPLETO
Use EXATAMENTE estes nomes de variável, todos dentro de `:root { ... }`, só cores em
hexadecimal (#rrggbb) e, nas fontes e no texto, os valores indicados:

| Variável | O que controla |
| --- | --- |
| --tema-ceu-topo | topo do degradê do céu do cabeçalho |
| --tema-ceu-base | base do degradê; encosta na onda do fim do cabeçalho |
| --tema-primaria | títulos, botão principal, letras do cartão-postal (escura) |
| --tema-secundaria | contorno de botões e abas |
| --tema-tinta | texto escuro sobre o céu; botão ativo do topo |
| --tema-destaque | acento quente: faixa do correio, xizinho, selo do cartão |
| --tema-mar-fundo | segunda cor da faixa do correio e faixa do progresso |
| --tema-sol | amarelo/dourado: sombra do título do cartão, foco dos balões |
| --tema-areia | fundo da página e onda do cabeçalho (cor clara e quente ou fria) |
| --tema-papel | papel do cartão-postal (quase branco) |
| --tema-fonte-titulo | nome de UMA fonte do Google Fonts, entre aspas (ex.: "Fredoka") |
| --tema-selo-texto | texto pequeno acima do título do cartão, entre aspas, com acentos |
| --mar | cor de barra de progresso, horários e passeios |
| --fundo | use sempre `var(--tema-areia)` |
| --areia | faixas e selos de areia (um tom mais escuro que --tema-areia) |
| --verde | estado "feito" e confirmações |
| --tx | texto corrido |
| --sub | texto secundário |

Regras que você DEVE respeitar:
1. Contraste mínimo 4,5:1 (WCAG AA) em: --tema-primaria sobre #ffffff; --tema-tinta sobre
   --tema-ceu-topo e sobre --tema-ceu-base; --tx e --sub sobre --fundo; --tema-primaria
   sobre --tema-papel; branco sobre --tema-primaria e sobre --mar.
2. --tema-ceu-topo é mais claro que --tema-ceu-base.
3. --tema-areia e --tema-papel são claros (luminosidade acima de 90%).
4. A fonte do título deve existir no Google Fonts, ter peso 600 ou 700 e suportar
   acentos do português. Evite fontes finas ou muito ornamentadas.
5. Comente em português, no próprio arquivo, o porquê de cada escolha (uma linha cada).
6. Não crie variáveis novas nem mude os nomes.

## Entrega 2: a linha do Google Fonts
Uma única linha `<link href="https://fonts.googleapis.com/css2?family=...&display=swap" rel="stylesheet">`
com a fonte escolhida (pesos 600 e 700).

## Entrega 3: textos do cartão-postal
- Texto do selo (vai em --tema-selo-texto): até 28 caracteres.
- Título do cartão: até 32 caracteres.
- Frase de boas-vindas da capa: uma frase curta e calorosa.

## Entrega 4: notas para o cenário (opcional, só texto)
Em até 6 itens, diga o que eu deveria desenhar/trocar nos SVGs (capa e cenas dos dias) para
combinar com o tema: elemento principal, vegetação, animal que voa, "barquinho" equivalente,
textura do chão (areia, neve, pedra, terra), efeito de céu.

Formato da resposta: quatro blocos com os títulos "Entrega 1" a "Entrega 4". A Entrega 1
dentro de um bloco de código css. Nada de introdução nem conclusão.
````

---

## 3. Colocar a resposta no projeto

1. **Entrega 1**: substitua o conteúdo de `frontend/css/tema.css` pelo que a IA devolveu.
2. **Entrega 2**: no `frontend/index.html`, troque o `<link ... fonts.googleapis.com ...>` que já existe no `<head>` pela nova linha. Mantenha a fonte `Nunito Sans` junto, se quiser o texto corrido igual.
3. **Entrega 3**:
   - o texto do selo já está dentro de `tema.css` (`--tema-selo-texto`);
   - o título do cartão fica no `index.html`, no parágrafo `<p class="placa">`;
   - a frase de boas-vindas é editada no próprio site: **✏️ Editar viagem → Frase da capa**.
4. **Entrega 4**: use como lista de tarefas em [PERSONALIZAR.md](PERSONALIZAR.md#4-trocar-o-cenário).
5. Recarregue com **Ctrl+F5**. Confira o cabeçalho, os botões e os cartões do roteiro.

### Se algo ficou ruim

| Sintoma | O que ajustar |
| --- | --- |
| Texto do cabeçalho difícil de ler | escureça `--tema-tinta` ou clareie `--tema-ceu-topo` |
| Título do cartão apagado | escureça `--tema-primaria` |
| Fundo da página "lavado" | escureça um pouco `--tema-areia` e `--areia` |
| Fonte do título não mudou | confira o `<link>` no `<head>` e o nome exato em `--tema-fonte-titulo` |
| Faixa do correio sem graça | troque `--tema-destaque` e `--tema-mar-fundo` por duas cores bem diferentes entre si |

---

## 4. Exemplo preenchido (para ter uma ideia)

Dados enviados: "Gramado (RS), inverno de julho de 2027, entardecer frio, casal, romântica, gosto de vinho e dourado".

```css
:root {
  --tema-ceu-topo: #d6e6f2;
  --tema-ceu-base: #6f9bc2;
  --tema-primaria: #7a1f33;   /* vinho: remete a vinho e lareira */
  --tema-secundaria: #5b86ae;
  --tema-tinta: #1d2a3a;
  --tema-destaque: #b8323f;
  --tema-mar-fundo: #3d6a91;
  --tema-sol: #f0c35a;        /* dourado de luz acesa */
  --tema-areia: #f2f5f8;      /* neve */
  --tema-papel: #fffdf8;
  --tema-fonte-titulo: "Fraunces";
  --tema-selo-texto: "Serra Gaúcha · Inverno";
  --mar: #3f6f98;
  --fundo: var(--tema-areia);
  --areia: #dde6ee;
  --verde: #2f6b47;
  --tx: #1d2a3a;
  --sub: #566677;
}
```

Para o cenário desse exemplo, a IA devolveria algo como: pinheiros no lugar dos coqueiros, chão de neve no lugar da areia, balão de ar quente no lugar do barco e flocos caindo no lugar das gaivotas.
