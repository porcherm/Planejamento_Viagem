# Cronograma_Viagens

Planner de viagem interativo para a família organizar e acompanhar um roteiro de cinco dias pelo litoral de Pernambuco e Alagoas: Carneiros, Maragogi e Ilha de Santo Aleixo, de 23 a 27 de outubro de 2027.

**Site:** https://porcherm.github.io/Planejamento_Viagem/

## O que dá para fazer

- Ver a contagem regressiva até a viagem.
- Navegar pelo roteiro dia a dia, com horários, paradas e sugestões de restaurantes.
- Abrir os locais no Google Maps.
- Consultar as marés, os trechos de carro e o mapa esquemático.
- Marcar o que já foi feito e filtrar entre todas, pendentes e feitas.
- Montar a mala de praia.
- Copiar o resumo do progresso para o WhatsApp.
- Enviar as marcações por link (disponível quando a página é aberta por um endereço `http` ou `https`).

As marcações e a mala ficam salvas no próprio navegador de cada pessoa.

Antes de viajar, confirme as marés na tábua oficial da Marinha.

## Como abrir

Clique duas vezes em `frontend/index.html`. Não é preciso instalar nada.

## Tecnologias

HTML, CSS e TypeScript, sem servidor nem banco de dados.

## Pastas

- `frontend/css`: visual
- `frontend/src/domain`: dados do roteiro, marés e mala
- `frontend/src/ui`: partes da tela
- `frontend/src/app`: cliques e contagem regressiva
- `frontend/src/infra`: o que fica salvo no navegador
- `frontend/src/shared`: funções de apoio
- `frontend/js`: JavaScript gerado (não editar)

## Depois de editar o TypeScript

Precisa do Node.js instalado.

```bash
npm install
npm run build
```

Para recompilar automaticamente a cada alteração, use `npm run watch`.

## Publicar no GitHub Pages

O site é a pasta `frontend`, publicada pelo branch `gh-pages`. Depois de fazer commit das alterações:

```bash
git push origin main
git subtree push --prefix frontend origin gh-pages
```
