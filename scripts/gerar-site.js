/**
 * Monta a pasta _site/ que vai para a Firebase Hosting.
 *
 * Copia só o que o navegador usa (página, visual e o JavaScript já compilado),
 * deixando de fora o código-fonte em TypeScript.
 *
 * Uso: npm run site   (compila o TypeScript e roda este script)
 */
const { cp, rm, access } = require("node:fs/promises");
const { join, resolve } = require("node:path");

const RAIZ = resolve(__dirname, "..");
const APP = join(RAIZ, "frontend");
const SAIDA = join(RAIZ, "_site");
const ARQUIVOS = ["index.html", "css", "js"];

async function gerarSite() {
  await rm(SAIDA, { recursive: true, force: true });
  for (const caminho of ARQUIVOS) {
    await access(join(APP, caminho));
    await cp(join(APP, caminho), join(SAIDA, caminho), { recursive: true });
  }
  console.log(`Site gerado em _site/ (${ARQUIVOS.join(", ")})`);
}

gerarSite().catch((erro) => {
  console.error("Não consegui gerar o site:", erro.message);
  process.exit(1);
});
