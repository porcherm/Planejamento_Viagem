// ---------- caminhos como "dias.0.paradas.2.titulo" ----------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Qualquer = any; // os caminhos vêm do próprio HTML gerado pelo editor

const pegar = (caminho: string): Qualquer =>
  caminho.split(".").reduce((o: Qualquer, k) => (o == null ? o : o[k]), viagem);

function separar(caminho: string): [Qualquer, string] {
  const partes = caminho.split(".");
  const chave = partes.pop()!;
  return [partes.length ? pegar(partes.join(".")) : viagem, chave];
}

const ehDia = (caminho: string): boolean => /^dias\.\d+$/.test(caminho);

// Depois de redesenhar, coloca o cursor no primeiro campo do item novo.
function focar(prefixo: string): void {
  const el = document.querySelector<HTMLElement>(`[data-e^="${prefixo}"]`);
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function mudou(): void {
  salvarViagem();
  render();
}

// ---------- confirmação com dois toques ----------
let armado: { el: HTMLElement; texto: string; t: number } | null = null;

function confirmar(b: HTMLElement, pergunta: string): boolean {
  if (armado && armado.el === b) {
    clearTimeout(armado.t);
    armado = null;
    return true;
  }
  if (armado) {
    clearTimeout(armado.t);
    armado.el.innerHTML = armado.texto;
  }
  const atual = { el: b, texto: b.innerHTML, t: 0 };
  atual.t = window.setTimeout(() => {
    atual.el.innerHTML = atual.texto;
    if (armado === atual) armado = null;
  }, 3000);
  armado = atual;
  b.textContent = pergunta;
  return false;
}

// ---------- avisos rápidos, com "desfazer" quando a viagem é trocada ----------
let tempoAviso: number | undefined;

function toast(msg: string, desfazer?: () => void): void {
  const t = $("#toast");
  t.innerHTML = `<span>${esc(msg)}</span>${desfazer ? '<button type="button" id="desfazer">↩️ Desfazer</button>' : ""}`;
  t.hidden = false;
  if (desfazer) {
    $("#desfazer").onclick = () => {
      desfazer();
      t.hidden = true;
    };
  }
  clearTimeout(tempoAviso);
  tempoAviso = window.setTimeout(() => (t.hidden = true), desfazer ? 10000 : 5000);
}

function trocarViagem(nova: Viagem, msg: string, limpar: boolean): void {
  const antes = { viagem, feitos: new Set(feitos), naMala: new Set(naMala), atual };
  viagem = nova;
  atual = 0;
  if (limpar) {
    feitos.clear();
    naMala.clear();
  }
  salvarViagem();
  salvarFeitos();
  salvarMala();
  render();
  scrollTo(0, 0);
  toast(msg, () => {
    viagem = antes.viagem;
    feitos = antes.feitos;
    naMala = antes.naMala;
    atual = antes.atual;
    salvarViagem();
    salvarFeitos();
    salvarMala();
    render();
  });
}

// ---------- mala ----------
function porNaMala(): void {
  const campo = $<HTMLInputElement>("#novoItem");
  const item = campo.value.trim();
  if (!item) return campo.focus();
  if (viagem.mala.includes(item)) {
    toast("Esse item já está na lista.");
    return;
  }
  viagem.mala.push(item);
  mudou();
  $("#novoItem").focus();
}

// ---------- copiar ----------
async function copiar(txt: string): Promise<void> {
  const m = $<HTMLTextAreaElement>("#manual");
  m.hidden = true;
  try {
    await navigator.clipboard.writeText(txt);
    $("#aviso").textContent = "Copiado! Agora é só colar no WhatsApp 🌴";
  } catch (e) {
    m.hidden = false;
    m.value = txt;
    m.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    $("#aviso").textContent = ok ? "Copiado" : "Selecione o texto abaixo e copie.";
  }
}

async function copiarLinkViagem(): Promise<void> {
  const url = location.href.split("#")[0] + "#v=" + (await codificarViagem(viagem));
  try {
    await navigator.clipboard.writeText(url);
    toast("Link copiado. Quem abrir vai poder carregar esta viagem.");
  } catch (e) {
    window.prompt("Copie o link da viagem:", url);
  }
}

function resumoWhatsApp(): string {
  const ids = idsDaViagem();
  const n = ids.filter((id) => feitos.has(id)).length;
  let t = `*${viagem.titulo || "Nossa viagem"}*\nProgresso: ${n}/${ids.length}\n`;
  viagem.dias.forEach((d, i) => {
    const dt = dataDoDia(viagem, i);
    t += `\n*Dia ${i + 1}${dt ? ` (${ddmm(dt)})` : ""} ${nomeDoDia(i)}*\n`;
    t += d.paradas.map((p) => [feitos.has(p.id) ? "✅" : "⬜", p.hora, p.titulo || "Parada sem nome"].filter(Boolean).join(" ")).join("\n") + "\n";
  });
  return t;
}

// ---------- botões do modo edição ----------
function acao(b: HTMLElement): void {
  const a = b.dataset.a;
  const c = b.dataset.e || "";
  if (a === "add") {
    const lista = pegar(c);
    const modelo = NOVOS[b.dataset.novo || ""];
    if (!Array.isArray(lista) || !modelo) return;
    lista.push(modelo());
    if (c === "dias") atual = lista.length - 1;
    mudou();
    focar(`${c}.${lista.length - 1}.`);
  } else if (a === "del") {
    const [lista, k] = separar(c);
    if (!Array.isArray(lista) || (ehDia(c) && lista.length <= 1)) return;
    if (!confirmar(b, b.classList.contains("ico") ? "Excluir?" : "Tocar de novo para excluir")) return;
    const i = Number(k);
    lista.splice(i, 1);
    if (ehDia(c) && atual > i) atual--;
    mudou();
  } else if (a === "up" || a === "down") {
    const [lista, k] = separar(c);
    const i = Number(k);
    const j = a === "up" ? i - 1 : i + 1;
    if (!Array.isArray(lista) || j < 0 || j >= lista.length) return;
    [lista[i], lista[j]] = [lista[j], lista[i]];
    if (ehDia(c)) atual = atual === i ? j : atual === j ? i : atual;
    mudou();
    const pai = c.slice(0, c.lastIndexOf("."));
    document.querySelector<HTMLButtonElement>(`[data-a="${a}"][data-e="${pai}.${j}"]:not(:disabled)`)?.focus();
  } else if (a === "tirarMala") {
    viagem.mala.splice(Number(b.dataset.i), 1);
    mudou();
  } else if (a === "porMala") {
    porNaMala();
  } else if (a === "nova") {
    trocarViagem(viagemNova(), "Viagem nova criada. Comece pelo nome e pelo primeiro dia.", true);
    focar("titulo");
  } else if (a === "exemplo") {
    trocarViagem(exemplo(), "A viagem de exemplo foi aberta.", false);
  } else if (a === "baixar") {
    baixarArquivo(viagem);
    toast("Arquivo salvo na pasta de downloads.");
  } else if (a === "abrir") {
    $("#arquivo").click();
  } else if (a === "linkViagem") {
    copiarLinkViagem();
  }
}

// ---------- cliques ----------
document.addEventListener("click", (e) => {
  const el = e.target as Element;
  const b = el.closest<HTMLButtonElement>("button");
  if (b && !b.disabled) {
    if (b.dataset.a) return acao(b);
    if (b.dataset.dia !== undefined) {
      atual = Number(b.dataset.dia);
      render();
      $("#dia").scrollIntoView({ behavior: "smooth" });
    }
    if (b.dataset.f) {
      filtro = b.dataset.f as Filtro;
      render();
    }
    if (b.dataset.mala !== undefined) {
      const item = viagem.mala[Number(b.dataset.mala)];
      naMala.has(item) ? naMala.delete(item) : naMala.add(item);
      salvarMala();
      renderMala();
    }
  }
  const c = el.closest(".cena");
  if (c) c.classList.toggle("tarde");
});

// ---------- digitação nos campos do modo edição ----------
document.addEventListener("input", (e) => {
  const el = e.target as HTMLInputElement;
  const c = el.dataset && el.dataset.e;
  if (!c || el.tagName === "BUTTON") return;
  const [o, k] = separar(c);
  if (!o || typeof o !== "object" || !(k in o)) return;
  o[k] = el.value;
  salvarViagem();
  renderCabecalho();
  renderAbas();
  const tit = document.querySelector("#dia .topo h2");
  if (c === "inicio" && tit) {
    const data = rotuloData(atual);
    tit.textContent = `Dia ${atual + 1}${data ? ` · ${data}` : ""}`;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.target as HTMLElement).id === "novoItem") {
    e.preventDefault();
    porNaMala();
  }
});

// ---------- marcar parada como feita ----------
document.addEventListener("change", (e) => {
  const c = e.target as HTMLInputElement;
  const id = c.dataset.id;
  if (!id) return;
  c.checked ? feitos.add(id) : feitos.delete(id);
  salvarFeitos();
  render();
  const dia = viagem.dias[atual];
  if (c.checked && diaCompleto(dia)) festa();
});

document.addEventListener(
  "toggle",
  (e) => {
    const det = e.target as HTMLDetailsElement;
    const k = det.dataset && det.dataset.k;
    if (k) det.open ? abertos.add(k) : abertos.delete(k);
  },
  true
);

// ---------- botões fixos da página ----------
$("#iniciar").onclick = () => fecharCapa(false);
$("#editarCapa").onclick = () => fecharCapa(true);

$("#editar").onclick = () => {
  editando = !editando;
  render();
  if (!editando) toast("Pronto! Tudo foi salvo neste navegador.");
};

$("#copiar").onclick = () => copiar(resumoWhatsApp());

$("#reset").onclick = (e) => {
  const b = e.currentTarget as HTMLButtonElement;
  if (!confirmar(b, "Tocar de novo para zerar")) return;
  feitos.clear();
  salvarFeitos();
  render();
};

if (podeUsarLink()) {
  $("#link").hidden = false;
  $("#link").onclick = () => copiar(location.href.split("#")[0] + "#p=" + [...somenteDaViagem([...feitos])].join("."));
}

$<HTMLInputElement>("#arquivo").onchange = async (e) => {
  const input = e.currentTarget as HTMLInputElement;
  const arquivo = input.files && input.files[0];
  input.value = "";
  if (!arquivo) return;
  const nova = await lerArquivo(arquivo);
  if (nova) trocarViagem(nova, `Viagem “${nova.titulo || "sem nome"}” aberta.`, false);
  else toast("Não consegui ler esse arquivo. Escolha um .json salvo por este planner.");
};

// ---------- links recebidos: marcações (#p=) ou viagem inteira (#v=) ----------
async function lerLink(): Promise<void> {
  const h = location.hash;
  const caixa = $("#receber");
  const fechar = (): void => {
    caixa.hidden = true;
    history.replaceState(null, "", location.pathname + location.search);
  };
  if (h.startsWith("#p=")) {
    const novo = somenteDaViagem(h.slice(3).split("."));
    caixa.innerHTML = `<p><b>Este link trouxe marcações da família.</b></p><div class="linha"><button id="sim" class="pri">Usar as do link</button><button id="nao">Manter as minhas</button></div>`;
    caixa.hidden = false;
    $("#sim").onclick = () => {
      feitos = novo;
      salvarFeitos();
      fechar();
      render();
    };
    $("#nao").onclick = fechar;
  } else if (h.startsWith("#v=")) {
    const nova = await decodificarViagem(h.slice(3));
    caixa.hidden = false;
    if (!nova) {
      caixa.innerHTML = `<p><b>Este link de viagem veio incompleto.</b> Peça para enviarem de novo.</p><div class="linha"><button id="nao">Fechar</button></div>`;
      $("#nao").onclick = fechar;
      return;
    }
    caixa.innerHTML = `<p><b>Este link traz a viagem “${esc(nova.titulo || "sem nome")}”.</b> Quer abrir no lugar da que está neste aparelho?</p><div class="linha"><button id="sim" class="pri">Abrir esta viagem</button><button id="nao">Manter a minha</button></div>`;
    $("#sim").onclick = () => {
      fechar();
      trocarViagem(nova, "Viagem do link aberta.", false);
    };
    $("#nao").onclick = fechar;
  }
}
