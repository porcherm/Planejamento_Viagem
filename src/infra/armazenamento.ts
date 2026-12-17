// ---------- o que fica salvo no navegador ----------
const CHAVE_VIAGEM = "planner-viagem-v1";
const CHAVE_FEITOS = "roteiro-carneiros-v1"; // nome antigo mantido para não perder as marcações
const CHAVE_MALA = "roteiro-carneiros-mala";

function ler(chave: string): unknown {
  try {
    const s = localStorage.getItem(chave);
    return s ? JSON.parse(s) : null;
  } catch (e) {
    return null;
  }
}

function gravar(chave: string, valor: unknown): void {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch (e) {}
}

// Sem viagem salva, abre o exemplo.
let viagem: Viagem = (() => {
  const salva = ler(CHAVE_VIAGEM);
  return pareceViagem(salva) ? normalizar(salva) : exemplo();
})();
let feitos = new Set<string>(comoLista(ler(CHAVE_FEITOS)).map(comoTexto));
let naMala = new Set<string>(comoLista(ler(CHAVE_MALA)).map(comoTexto));

const salvarViagem = (): void => gravar(CHAVE_VIAGEM, viagem);
const salvarFeitos = (): void => gravar(CHAVE_FEITOS, [...feitos]);
const salvarMala = (): void => gravar(CHAVE_MALA, [...naMala]);

const idsDaViagem = (): string[] => viagem.dias.flatMap((d) => d.paradas.map((p) => p.id));
const somenteDaViagem = (ids: string[]): Set<string> => {
  const validos = new Set(idsDaViagem());
  return new Set(ids.filter((i) => validos.has(i)));
};
