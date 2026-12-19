# Design e animações

Referência do visual: o que existe, de onde vem e como mudar. Cores, fonte e texto do selo moram em [`tema.css`](../frontend/css/tema.css); o restante está em [`estilos.css`](../frontend/css/estilos.css) (as regras mais novas ficam no fim do arquivo, em blocos com comentário).

## Princípios

- **Praia, leve e tátil**: cantos arredondados, sombras suaves, fonte redonda, texturas discretas (grão de areia, borda de correio).
- **Tudo cabe numa tela**: o cabeçalho é compacto (cartão, título, botões e balão numa tela de celular).
- **Movimento é decoração, nunca informação**: com "reduzir movimento" ligado, `@media (prefers-reduced-motion: reduce)` zera animações e transições (`animation:none!important`). A leitura não depende delas.
- **Texto da pessoa nunca vira HTML** (`esc()` ou `textContent`).

## Tokens (variáveis CSS)

| Variável | Papel |
| --- | --- |
| `--tema-ceu-topo`, `--tema-ceu-base` | degradê do céu do cabeçalho |
| `--tema-primaria`, `--tema-secundaria`, `--tema-tinta` | títulos/botões, contornos, texto sobre o céu |
| `--tema-destaque`, `--tema-mar-fundo`, `--tema-sol` | acentos: coral, verde-azulado, amarelo |
| `--tema-areia`, `--tema-papel` | fundo da página/onda, papel do cartão |
| `--tema-fonte-titulo`, `--tema-selo-texto` | tipografia e texto do selo |
| `--mar`, `--fundo`, `--areia`, `--verde`, `--tx`, `--sub` | base do restante da página |

No `estilos.css` cada uso tem um valor reserva: `var(--tema-primaria, #06707c)`. Sem o `tema.css`, o site continua igual.

## Componentes do cabeçalho

| Componente | Seletor | Notas |
| --- | --- | --- |
| Cartão-postal | `.placa` | borda de correio aéreo (`border-image` com listras), levemente inclinado; selo e carimbo em `::after` e `<i>`; linha pequena em `::before` (`--tema-selo-texto`) |
| Subtítulo | `header h1` | nome da viagem, vem dos dados |
| Linhas pequenas | `#subtitulo` | datas, grupo e base |
| Botões de página | `.paginas` | Roteiro / Álbum |
| Balão de escrever | `.recados .balao.compor` | `contenteditable`; Enter confirma |
| Balões de recado | `.recadosLista .balao.msg` | grade de 2 colunas, flutuam com `vaga`; xizinho `.xis` só com `.sel` |
| Palmeiras | `.palm.e`, `.palm.d` | `<use href="#palmaC">`; a esquerda é espelhada com `scaleX(-1)` |
| Onda de areia | `.ondaTopo` | fecha o cabeçalho; tem uma segunda camada com o grão |
| Passarinhos | `.passaros .ave` | veja abaixo |

## Cartão de progresso (barco e mar)

`#progBar` é o barco (SVG 64×54, `.bote` balança). O mar é `.mar` com dois pseudo-elementos que repetem uma onda: `::before` passa **atrás** do casco, `::after` passa **na frente** e cobre a base dele, então o barco parece afundado na água. As duas andam em velocidades diferentes (`ondaT` e `ondaF`). `tela.ts` só move o barco (`style.left`), proporcional ao progresso.

## Areia

Em camadas, de baixo para cima:

1. **Gradiente** (`areiaMolhada` mais escura perto da água, `areiaSeca` mais clara) no `<defs>` da capa.
2. **Grão** (`<pattern id="graosAreia">`): azulejo de 90×90 com ~300 grãos escuros, claros e dourados, e pedrinhas com sombra e brilho. Gerado por [`scripts/gerar-areia.js`](../scripts/gerar-areia.js), repete sem emenda.
3. **Marcas de vento**: linhas onduladas claras e escuras na areia da capa.
4. **Espuma** (`.espuma`) e **caranguejo** (`.caranguejo`) por cima.
5. No resto do site, o mesmo grão aparece como `background-image` do `body` (fundo da página), na onda do cabeçalho e na faixa de areia das cenas dos dias.

## Animações

Todas em CSS, no fim do `estilos.css`. Cada uma tem o nome do elemento que anima.

### Capa

| Classe | Efeito |
| --- | --- |
| `.deriva` | o barco desliza devagar de um lado a outro |
| `.bote`, `.bandeira`, `.rastro` | balanço, bandeirinha tremulando, marolas ao redor do casco |
| `.halo` | aura do sol pulsando |
| `.nuvem` (`.n2`, `.n3`) | nuvens passando |
| `.gaivota`, `.asa` | gaivotas cruzando o céu e batendo asa |
| `.brilho circle` | pontinhos de luz piscando na água |
| `.espuma` | espuma indo e vindo na beira da areia |
| `.caranguejo` | caranguejo andando de lado |
| `#capa>svg:nth-of-type(2)` e `(3)` | palmeiras balançando (`palma`) |

### Cabeçalho

| Classe | Efeito |
| --- | --- |
| `.ave` | voo: `voaAve` (cruza a tela), `sobeAve` (sobe e desce), e o `path` bate asa com `bateAve` |
| `.balao` | entrada com pulo (`balaoEntra`/`balaoSobe`) e flutuação (`balaoFlutua`, `vaga`) |
| `.palm` | balançam em ritmos diferentes (`palmaH`, `palmaHe`) |

Dica de desempenho: as animações usam `transform`, `translate`, `rotate` e `opacity`, que não obrigam o navegador a recalcular o layout.

## Acessibilidade

- Desenhos decorativos têm `aria-hidden="true"`.
- O balão de escrever tem `role="textbox"` e `aria-label`; cada recado é focável com Tab; Enter alterna o xizinho e Esc o esconde.
- Contraste: confira os pares recomendados em [TEMA_PROMPT.md](TEMA_PROMPT.md#2-o-roteiro-para-colar-na-ia) ao trocar cores.
- Botões têm no mínimo 40 px de altura (o xizinho do balão é a exceção, por ser um gesto secundário).
