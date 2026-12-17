// ---------- regras dos dados da viagem ----------

const comoTexto = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
const comoLista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const comoObjeto = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

function novoId(): string {
  return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Aceita qualquer dado (arquivo, link, navegador) e devolve uma viagem válida.
function normalizar(v: unknown): Viagem {
  const o = comoObjeto(v);
  const usados = new Set<string>();
  const id = (x: unknown): string => {
    let s = comoTexto(x).replace(/[^\w-]/g, "");
    while (!s || usados.has(s)) s = novoId();
    usados.add(s);
    return s;
  };
  const inicio = comoTexto(o.inicio);
  const dias: Dia[] = comoLista(o.dias).map((d) => {
    const x = comoObjeto(d);
    const mare = comoTexto(x.mareBaixa);
    return {
      titulo: comoTexto(x.titulo),
      destaque: comoTexto(x.destaque),
      nota: comoTexto(x.nota),
      mareBaixa: /^\d{2}:\d{2}$/.test(mare) ? mare : "",
      total: comoTexto(x.total),
      paradas: comoLista(x.paradas).map((p) => {
        const y = comoObjeto(p);
        return {
          id: id(y.id),
          hora: comoTexto(y.hora),
          titulo: comoTexto(y.titulo),
          tipo: comoTexto(y.tipo),
          distancia: comoTexto(y.distancia),
          descricao: comoTexto(y.descricao),
          mapa: comoTexto(y.mapa),
          restaurantes: comoLista(y.restaurantes).map((r) => {
            const z = comoObjeto(r);
            return { nome: comoTexto(z.nome), onde: comoTexto(z.onde), pedir: comoTexto(z.pedir) };
          }),
        };
      }),
      trechos: comoLista(x.trechos).map((t) => {
        const z = comoObjeto(t);
        return { de: comoTexto(z.de), para: comoTexto(z.para), distancia: comoTexto(z.distancia) };
      }),
    };
  });
  if (!dias.length) dias.push(NOVOS.dia() as Dia);
  return {
    versao: 1,
    titulo: comoTexto(o.titulo),
    boasVindas: comoTexto(o.boasVindas),
    inicio: /^\d{4}-\d{2}-\d{2}$/.test(inicio) ? inicio : "",
    grupo: comoTexto(o.grupo),
    base: comoTexto(o.base),
    dias,
    mala: [...new Set(comoLista(o.mala).map(comoTexto).map((s) => s.trim()).filter(Boolean))],
    mapaNota: comoTexto(o.mapaNota),
    referencias: comoLista(o.referencias).map((r) => {
      const z = comoObjeto(r);
      const e = comoTexto(z.estilo);
      return {
        titulo: comoTexto(z.titulo),
        texto: comoTexto(z.texto),
        estilo: (e === "base" || e === "faixa" ? e : "") as EstiloRef,
      };
    }),
  };
}

// Um arquivo ou link só é aceito como viagem se tiver a lista de dias.
const pareceViagem = (v: unknown): boolean => Array.isArray(comoObjeto(v).dias);

// Modelos usados pelos botões "Adicionar".
const NOVOS: Record<string, () => unknown> = {
  dia: () => ({ titulo: "", destaque: "", nota: "", mareBaixa: "", total: "", paradas: [], trechos: [] }),
  parada: () => ({ id: novoId(), hora: "", titulo: "", tipo: "", distancia: "", descricao: "", mapa: "", restaurantes: [] }),
  restaurante: () => ({ nome: "", onde: "", pedir: "" }),
  trecho: () => ({ de: "", para: "", distancia: "" }),
  referencia: () => ({ titulo: "", texto: "", estilo: "" }),
};

function viagemNova(): Viagem {
  return normalizar({
    titulo: "",
    boasVindas: "Bem-vindos à nossa viagem!",
    dias: [NOVOS.dia()],
    mala: ["Documentos", "Carregador de celular", "Remédios"],
  });
}

// ---------- datas ----------
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

function dataDoDia(v: Viagem, i: number): Date | null {
  if (!v.inicio) return null;
  const [a, m, d] = v.inicio.split("-").map(Number);
  return new Date(a, m - 1, d + i);
}

const doisDigitos = (n: number): string => String(n).padStart(2, "0");
const ddmm = (dt: Date): string => `${doisDigitos(dt.getDate())}/${doisDigitos(dt.getMonth() + 1)}`;

function semana(dt: Date): string {
  const s = dt.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const porExtenso = (dt: Date, ano = false): string =>
  `${dt.getDate()} de ${MESES[dt.getMonth()]}${ano ? " de " + dt.getFullYear() : ""}`;

// "23 a 27 de outubro", "30 de outubro a 2 de novembro"...
function periodo(v: Viagem): string {
  const a = dataDoDia(v, 0);
  const b = dataDoDia(v, v.dias.length - 1);
  if (!a || !b) return "";
  if (v.dias.length === 1) return porExtenso(a);
  const outroAno = a.getFullYear() !== b.getFullYear();
  if (!outroAno && a.getMonth() === b.getMonth()) return `${a.getDate()} a ${porExtenso(b)}`;
  return `${porExtenso(a, outroAno)} a ${porExtenso(b, outroAno)}`;
}

// ---------- horários ----------
const formatarHora = (h: string): string => h.replace(":", "h");

function somarHora(h: string, minutos: number): string {
  const [a, b] = h.split(":").map(Number);
  const t = (((a * 60 + b + minutos) % 1440) + 1440) % 1440;
  return `${doisDigitos(Math.floor(t / 60))}h${doisDigitos(t % 60)}`;
}
