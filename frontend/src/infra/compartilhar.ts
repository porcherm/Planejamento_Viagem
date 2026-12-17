// ---------- levar a viagem para outra pessoa ou outro aparelho ----------

function paraBase64(bytes: Uint8Array): string {
  let s = "";
  bytes.forEach((c) => (s += String.fromCharCode(c)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

const deBase64 = (s: string): Uint8Array =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function passarPor(bytes: Uint8Array, fluxo: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const entrada = new Blob([bytes as BlobPart]).stream().pipeThrough(fluxo);
  return new Uint8Array(await new Response(entrada).arrayBuffer());
}

// O link leva a viagem inteira compactada depois de "#v=".
// "1" na frente indica dados compactados; "0", texto puro (navegadores antigos).
async function codificarViagem(v: Viagem): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(v));
  if (typeof CompressionStream === "undefined") return "0" + paraBase64(bytes);
  return "1" + paraBase64(await passarPor(bytes, new CompressionStream("deflate-raw")));
}

async function decodificarViagem(s: string): Promise<Viagem | null> {
  try {
    const bytes = deBase64(s.slice(1));
    const puro = s[0] === "1" ? await passarPor(bytes, new DecompressionStream("deflate-raw")) : bytes;
    const dados: unknown = JSON.parse(new TextDecoder().decode(puro));
    return pareceViagem(dados) ? normalizar(dados) : null;
  } catch (e) {
    return null;
  }
}

function nomeDoArquivo(v: Viagem): string {
  const base = (v.titulo || "viagem")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return (base || "viagem") + ".json";
}

function baixarArquivo(v: Viagem): void {
  const url = URL.createObjectURL(new Blob([JSON.stringify(v, null, 2)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nomeDoArquivo(v);
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function lerArquivo(arquivo: File): Promise<Viagem | null> {
  try {
    const dados: unknown = JSON.parse(await arquivo.text());
    return pareceViagem(dados) ? normalizar(dados) : null;
  } catch (e) {
    return null;
  }
}

// O link só funciona com a página aberta por um endereço da internet.
const podeUsarLink = (): boolean => window.top === window.self && location.protocol.startsWith("http");
