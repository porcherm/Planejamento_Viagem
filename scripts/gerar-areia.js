// Gera a textura de areia (grãos escuros, claros, dourados e pedrinhas) como um azulejo 90x90
// que se repete sem emenda.
//
// Uso:  node scripts/gerar-areia.js saida-pattern.txt saida-uri.txt
//   saida-pattern.txt  <pattern id="graosAreia"> para colar nos <defs> do index.html
//   saida-uri.txt      o mesmo azulejo como data URI, para o background-image do body
// Mude as cores e a quantidade de grãos abaixo para outro chão (neve, terra, pedra).
// A semente (seed) fixa o sorteio: o mesmo valor sempre gera a mesma areia.
if (process.argv.length < 4) {
  console.error("Uso: node scripts/gerar-areia.js saida-pattern.txt saida-uri.txt");
  process.exit(1);
}const fs = require("fs");
let seed = 5;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const T = 90;
const R = (n) => Math.round(n * 10) / 10;
const itens = [];
const add = (x, y, r, cor, op, el) => {
  // desenha de novo do outro lado da borda para não aparecer emenda
  for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) {
    const X = x + dx, Y = y + dy;
    if (X < -r * 2 || X > T + r * 2 || Y < -r * 2 || Y > T + r * 2) continue;
    itens.push(el ? el(X, Y) : `<circle cx="${R(X)}" cy="${R(Y)}" r="${R(r)}" fill="${cor}" opacity="${op}"/>`);
  }
};
for (let i = 0; i < 300; i++) {
  const t = rnd(), x = rnd() * T, y = rnd() * T;
  if (t < 0.5) add(x, y, 0.35 + rnd() * 0.55, "#8a6d3b", R(0.2 + rnd() * 0.25));
  else if (t < 0.8) add(x, y, 0.4 + rnd() * 0.6, "#fffaf0", R(0.45 + rnd() * 0.35));
  else add(x, y, 0.5 + rnd() * 0.7, "#c9a15f", R(0.3 + rnd() * 0.25));
}
// pedrinhas e pedaços de concha: sombra embaixo, brilho em cima
for (let i = 0; i < 7; i++) {
  const x = rnd() * T, y = rnd() * T, rx = 1.2 + rnd() * 1.2, ry = rx * (0.6 + rnd() * 0.3), rot = Math.round(rnd() * 180);
  add(x, y, rx, "", 0, (X, Y) =>
    `<ellipse cx="${R(X)}" cy="${R(Y + 0.5)}" rx="${R(rx)}" ry="${R(ry)}" fill="#8a6d3b" opacity=".35" transform="rotate(${rot} ${R(X)} ${R(Y)})"/>` +
    `<ellipse cx="${R(X)}" cy="${R(Y)}" rx="${R(rx)}" ry="${R(ry)}" fill="${rnd() < 0.5 ? "#e6d3a6" : "#cdb27a"}" opacity=".85" transform="rotate(${rot} ${R(X)} ${R(Y)})"/>` +
    `<ellipse cx="${R(X - rx * 0.25)}" cy="${R(Y - ry * 0.3)}" rx="${R(rx * 0.4)}" ry="${R(ry * 0.3)}" fill="#fffaf0" opacity=".6" transform="rotate(${rot} ${R(X)} ${R(Y)})"/>`);
}
const miolo = itens.join("");
const pattern = `<pattern id="graosAreia" width="${T}" height="${T}" patternUnits="userSpaceOnUse">${miolo}</pattern>`;
const svgUri = `<svg xmlns='http://www.w3.org/2000/svg' width='${T}' height='${T}' viewBox='0 0 ${T} ${T}'>${miolo.replace(/"/g, "'")}</svg>`;
const dataUri = "data:image/svg+xml," + svgUri.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");
fs.writeFileSync(process.argv[2], pattern);
fs.writeFileSync(process.argv[3], dataUri);
console.log(pattern.length, dataUri.length);
