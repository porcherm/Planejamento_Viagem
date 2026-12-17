// ---------- reduz a foto antes de enviar ----------
// Cada documento do Firestore aceita até 1 MiB: a foto grande fica abaixo disso.
const LIMITE_FOTO = 950_000; // caracteres do texto base64
const TENTATIVAS: [lado: number, qualidade: number][] = [[1600, 0.82], [1600, 0.7], [1280, 0.7], [1024, 0.65], [800, 0.6]];

class FotoInvalida extends Error {}

async function abrirImagem(arquivo: File): Promise<{ fonte: CanvasImageSource; largura: number; altura: number; liberar: () => void }> {
  try {
    const bmp = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
    return { fonte: bmp, largura: bmp.width, altura: bmp.height, liberar: () => bmp.close() };
  } catch (e) {
    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.src = url;
    try {
      await img.decode();
    } catch (_) {
      URL.revokeObjectURL(url);
      throw new FotoInvalida(arquivo.name);
    }
    return { fonte: img, largura: img.naturalWidth, altura: img.naturalHeight, liberar: () => URL.revokeObjectURL(url) };
  }
}

function desenhar(fonte: CanvasImageSource, largura: number, altura: number, lado: number, qualidade: number): string {
  const k = Math.min(1, lado / Math.max(largura, altura));
  const w = Math.max(1, Math.round(largura * k));
  const h = Math.max(1, Math.round(altura * k));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff"; // fundo branco para PNG transparente
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(fonte, 0, 0, w, h);
  return c.toDataURL("image/jpeg", qualidade);
}

async function prepararFoto(arquivo: File): Promise<FotoPronta> {
  if (!arquivo.type.startsWith("image/")) throw new FotoInvalida(arquivo.name);
  const img = await abrirImagem(arquivo);
  try {
    if (!img.largura || !img.altura) throw new FotoInvalida(arquivo.name);
    let dados = "";
    for (const [lado, q] of TENTATIVAS) {
      dados = desenhar(img.fonte, img.largura, img.altura, lado, q);
      if (dados.length <= LIMITE_FOTO) break;
    }
    if (dados.length > LIMITE_FOTO) throw new FotoInvalida(arquivo.name);
    const k = Math.min(1, 1600 / Math.max(img.largura, img.altura));
    return {
      dados,
      mini: desenhar(img.fonte, img.largura, img.altura, 480, 0.72),
      largura: Math.round(img.largura * k),
      altura: Math.round(img.altura * k),
    };
  } finally {
    img.liberar();
  }
}
