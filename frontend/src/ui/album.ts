// ---------- página Álbum ----------
type EstadoAlbum = "parado" | "sem-site" | "carregando" | "erro" | "entrar" | "pronto";
type ModoDialogo = "novo" | "adicionar" | "renomear";

const alb = {
  estado: "parado" as EstadoAlbum,
  erro: "",
  usuario: null as Usuario | null,
  albuns: [] as Album[],
  aberto: null as string | null,
  fotos: [] as Foto[],
  pararAlbuns: null as null | (() => void),
  pararFotos: null as null | (() => void),
  iniciado: false,
};
const originais = new Map<string, string>();

const albumAberto = (): Album | undefined => alb.albuns.find((a) => a.id === alb.aberto);
const plural = (n: number, um: string, varios: string): string => `${n} ${n === 1 ? um : varios}`;

// ---------- trocar de página: #album na barra de endereço ----------
const naPaginaAlbum = (): boolean => location.hash === "#album";

function mostrarPagina(): void {
  const album = naPaginaAlbum();
  document.body.classList.toggle("naAlbum", album);
  $("#paginaRoteiro").hidden = album;
  $("#paginaAlbum").hidden = !album;
  document.querySelectorAll<HTMLElement>("[data-pagina]").forEach((b) => {
    const on = b.dataset.pagina === (album ? "album" : "roteiro");
    b.classList.toggle("on", on);
    if (on) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  if (album) iniciarAlbum();
}

function irParaPagina(p: string): void {
  if ((p === "album") === naPaginaAlbum()) return;
  history.pushState(null, "", p === "album" ? "#album" : location.pathname + location.search);
  mostrarPagina();
  scrollTo(0, 0);
}

// ---------- conexão e conta ----------
function pararOuvintes(): void {
  alb.pararAlbuns?.();
  alb.pararFotos?.();
  alb.pararAlbuns = alb.pararFotos = null;
}

function falhou(e: unknown): void {
  const msg = mensagemDeErro(e);
  if (!msg) return;
  alb.estado = "erro";
  alb.erro = msg;
  renderAlbum();
}

function iniciarAlbum(): void {
  if (alb.iniciado) return renderAlbum();
  alb.iniciado = true;
  if (!location.protocol.startsWith("http")) {
    alb.estado = "sem-site";
    return renderAlbum();
  }
  alb.estado = "carregando";
  renderAlbum();
  observarUsuario(async (u) => {
    alb.usuario = u;
    pararOuvintes();
    alb.aberto = null;
    if (!u) {
      alb.estado = "entrar";
      return renderAlbum();
    }
    alb.estado = "carregando";
    renderAlbum();
    try {
      alb.estado = "pronto";
      alb.pararAlbuns = await observarAlbuns((lista) => {
        alb.albuns = lista;
        if (alb.aberto && !albumAberto()) fecharAlbum();
        renderAlbum();
      }, falhou);
      renderAlbum();
    } catch (e) {
      falhou(e);
    }
  }).catch((e) => {
    alb.iniciado = false;
    falhou(e);
  });
}

async function abrirAlbum(id: string): Promise<void> {
  alb.pararFotos?.();
  alb.aberto = id;
  alb.fotos = [];
  renderAlbum();
  scrollTo(0, 0);
  try {
    alb.pararFotos = await observarFotos(id, (lista) => {
      alb.fotos = lista;
      renderAlbum();
      atualizarVisor();
    }, falhou);
  } catch (e) {
    falhou(e);
  }
}

function fecharAlbum(): void {
  alb.pararFotos?.();
  alb.pararFotos = null;
  alb.aberto = null;
  alb.fotos = [];
}

// ---------- desenho da página ----------
function cartaoConta(): string {
  const u = alb.usuario;
  if (!u) return "";
  const foto = /^https:\/\//.test(u.foto) ? `<img src="${esc(u.foto)}" alt="" referrerpolicy="no-referrer">` : "";
  return `<div class="quem">${foto}<span>${esc(u.nome || u.email)}</span><button type="button" data-alb="sair">Sair</button></div>`;
}

function etiquetaDoAlbum(a: Album): string {
  if (!a.dono) return `<span class="etiqueta">👥 de ${esc(a.donoNome || "outra pessoa")}</span>`;
  return a.membros.length ? `<span class="etiqueta">👥 ${a.membros.length}</span>` : "";
}

function listaDeAlbuns(): string {
  const vazio = !alb.albuns.length;
  const novo = `<button type="button" class="quadroMais" data-alb="novo"><span class="mais" aria-hidden="true">+</span><span>Novo álbum</span></button>`;
  const capas = alb.albuns
    .map(
      (a) => `<button type="button" class="capaAlbum" data-alb="abrir" data-id="${esc(a.id)}">
      ${a.capa ? `<img src="${a.capa}" alt="" loading="lazy">` : '<span class="semCapa" aria-hidden="true">📷</span>'}
      <span class="nome">${esc(a.nome)}</span><span class="qtd">${plural(a.total, "foto", "fotos")}${etiquetaDoAlbum(a)}</span></button>`
    )
    .join("");
  return `<div class="grade${vazio ? " vazia" : ""}">${novo}${capas}</div>
  ${vazio ? '<p class="sub centro">Toque no <b>+</b> para criar o primeiro álbum e escolher as fotos.</p>' : ""}`;
}

function albumAbertoHtml(): string {
  const a = albumAberto();
  if (!a) return '<p class="sub">Carregando…</p>';
  const fotos = alb.fotos
    .map((f, i) => `<button type="button" class="miniatura" data-alb="ver" data-i="${i}" aria-label="Ver foto ${i + 1}"><img src="${f.mini}" alt="" loading="lazy"></button>`)
    .join("");
  return `<div class="topo"><button type="button" data-alb="voltar">← Álbuns</button>
    ${a.dono
      ? `<div class="acoes"><button type="button" data-alb="compartilhar">👥 Compartilhar</button><button type="button" data-alb="renomear">✏️ Renomear</button><button type="button" class="perigo" data-alb="apagarAlbum">🗑️ Apagar álbum</button></div>`
      : ""}</div>
    <h2 class="nomeAlbum">${esc(a.nome)}</h2><p class="sub">${plural(a.total, "foto", "fotos")}${
      a.dono ? (a.membros.length ? ` · compartilhado com ${plural(a.membros.length, "pessoa", "pessoas")}` : "") : ` · compartilhado por ${esc(a.donoNome || "outra pessoa")}`
    }</p>
    <div class="grade fotos"><button type="button" class="quadroMais" data-alb="adicionar"><span class="mais" aria-hidden="true">+</span><span>Adicionar fotos</span></button>${fotos}</div>`;
}

function conteudoAlbum(): string {
  switch (alb.estado) {
    case "sem-site":
      return `<p>O álbum guarda as fotos na internet para você ver de qualquer aparelho. Ele funciona no site publicado:</p>
        <div class="linha"><a class="btn pri" href="https://planejamento-viagem-app.web.app/#album">Abrir o álbum no site</a></div>`;
    case "erro":
      return `<p>${esc(alb.erro)}</p><div class="linha"><button type="button" class="pri" data-alb="tentar">Tentar de novo</button></div>`;
    case "entrar":
      return `<p>As fotos ficam guardadas na internet, ligadas à sua conta Google, e só você, e quem você escolher, as vê.</p>
        <p class="sub">Entre com a sua conta Google para ver e adicionar fotos de qualquer aparelho.</p>
        <div class="linha"><button type="button" class="pri" data-alb="entrar">Entrar com Google</button></div>`;
    case "pronto":
      return alb.aberto ? albumAbertoHtml() : listaDeAlbuns();
    default:
      return '<p class="sub">Carregando…</p>';
  }
}

function renderAlbum(): void {
  if (!naPaginaAlbum()) return;
  $("#paginaAlbum").innerHTML = `<section class="card"><div class="topo"><h2>📷 Álbum</h2>${cartaoConta()}</div>
    ${alb.estado === "pronto" && !alb.aberto ? '<p class="sub">Suas fotos da viagem, guardadas na sua conta Google.</p>' : ""}
    <div class="albumCorpo">${conteudoAlbum()}</div></section>`;
}

// ---------- janela de novo álbum / adicionar fotos / renomear ----------
let modo: ModoDialogo = "novo";
let escolhidas: { arquivo: File; url: string }[] = [];
let enviando = false;

function abrirDialogo(m: ModoDialogo): void {
  modo = m;
  limparEscolhidas();
  const a = albumAberto();
  $("#dialogoTitulo").textContent = m === "novo" ? "Novo álbum" : m === "adicionar" ? `Adicionar fotos em “${a ? a.nome : ""}”` : "Renomear álbum";
  $("#campoNome").hidden = m === "adicionar";
  $("#campoFotos").hidden = m === "renomear";
  $<HTMLInputElement>("#nomeAlbum").value = m === "renomear" && a ? a.nome : "";
  $("#dialogoOk").textContent = m === "novo" ? "Criar álbum" : m === "adicionar" ? "Enviar fotos" : "Salvar";
  $("#dialogoErro").textContent = "";
  $("#envio").hidden = true;
  $<HTMLDialogElement>("#dialogoAlbum").showModal();
  (m === "adicionar" ? $("#escolherFotos") : $("#nomeAlbum")).focus();
}

function limparEscolhidas(): void {
  escolhidas.forEach((e) => URL.revokeObjectURL(e.url));
  escolhidas = [];
  renderEscolhidas();
}

function juntarEscolhidas(arquivos: FileList | File[]): void {
  for (const arquivo of Array.from(arquivos)) {
    if (!arquivo.type.startsWith("image/")) continue;
    escolhidas.push({ arquivo, url: URL.createObjectURL(arquivo) });
  }
  renderEscolhidas();
}

function renderEscolhidas(): void {
  $("#previas").innerHTML = escolhidas
    .map((e, i) => `<div class="previa"><img src="${e.url}" alt=""><button type="button" data-alb="tirarEscolhida" data-i="${i}" aria-label="Tirar esta foto">×</button></div>`)
    .join("");
  // Arquivo que o navegador não consegue abrir: aviso no lugar da prévia.
  document.querySelectorAll<HTMLImageElement>("#previas img").forEach((img) =>
    img.addEventListener("error", () => {
      const caixa = img.parentElement!;
      caixa.classList.add("ruim");
      img.replaceWith(document.createTextNode("⚠️ não abre"));
    })
  );
  $("#qtdEscolhidas").textContent = escolhidas.length ? plural(escolhidas.length, "foto escolhida", "fotos escolhidas") : "";
}

function travarDialogo(travar: boolean): void {
  enviando = travar;
  document.querySelectorAll<HTMLButtonElement>("#dialogoAlbum button").forEach((b) => (b.disabled = travar));
  $<HTMLInputElement>("#nomeAlbum").disabled = travar;
}

async function confirmarDialogo(): Promise<void> {
  if (enviando) return;
  const erro = $("#dialogoErro");
  const nome = $<HTMLInputElement>("#nomeAlbum").value.trim();
  erro.textContent = "";
  if (modo !== "adicionar" && !nome) {
    erro.textContent = "Dê um nome ao álbum.";
    return $("#nomeAlbum").focus();
  }
  if (modo === "adicionar" && !escolhidas.length) {
    erro.textContent = "Escolha pelo menos uma foto.";
    return;
  }
  travarDialogo(true);
  try {
    if (modo === "renomear") {
      await renomearAlbum(alb.aberto!, nome);
      $<HTMLDialogElement>("#dialogoAlbum").close();
      return;
    }
    const id = modo === "novo" ? await criarAlbum(nome) : alb.aberto!;
    const total = escolhidas.length;
    let capa = modo === "novo" || !(albumAberto() && albumAberto()!.capa);
    let ruins = 0;
    if (total) $("#envio").hidden = false;
    for (let i = 0; i < total; i++) {
      $("#envioTxt").textContent = `Enviando ${i + 1} de ${total}…`;
      $("#envioBarra").style.width = `${(i / total) * 100}%`;
      try {
        await adicionarFoto(id, await prepararFoto(escolhidas[i].arquivo), capa);
        capa = false;
      } catch (e) {
        if (!(e instanceof FotoInvalida)) throw e;
        ruins++;
      }
    }
    $("#envioBarra").style.width = "100%";
    $<HTMLDialogElement>("#dialogoAlbum").close();
    if (modo === "novo") abrirAlbum(id);
    const enviadas = total - ruins;
    toast(
      ruins
        ? `${plural(enviadas, "foto enviada", "fotos enviadas")}. ${plural(ruins, "não pôde ser lida", "não puderam ser lidas")} (formato não suportado).`
        : modo === "novo"
          ? `Álbum criado${total ? ` com ${plural(total, "foto", "fotos")}` : ""}.`
          : `${plural(enviadas, "foto enviada", "fotos enviadas")}.`
    );
  } catch (e) {
    erro.textContent = mensagemDeErro(e) || "Não foi possível concluir.";
  } finally {
    travarDialogo(false);
  }
}

// ---------- compartilhar ----------
const EMAIL_VALIDO = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;

function renderMembros(): void {
  const a = albumAberto();
  const lista = a ? a.membros : [];
  $("#listaMembros").innerHTML = lista.length
    ? lista.map((m) => `<li><span>${esc(m)}</span><button type="button" class="perigo" data-alb="tirarMembro" data-email="${esc(m)}">Remover</button></li>`).join("")
    : '<li class="vazio">Ainda não há ninguém. Só você vê este álbum.</li>';
}

function abrirCompartilhar(): void {
  const a = albumAberto();
  if (!a || !a.dono) return;
  $("#compTitulo").textContent = `Compartilhar “${a.nome}”`;
  $<HTMLInputElement>("#emailMembro").value = "";
  $("#compErro").textContent = "";
  renderMembros();
  $<HTMLDialogElement>("#dialogoCompartilhar").showModal();
  $("#emailMembro").focus();
}

async function mudarMembros(novos: string[], aviso: string): Promise<void> {
  const a = albumAberto();
  if (!a) return;
  try {
    await compartilharAlbum(a.id, novos);
    a.membros = novos; // o banco avisa em seguida; isto só adianta a tela
    renderMembros();
    renderAlbum();
    toast(aviso);
  } catch (e) {
    $("#compErro").textContent = mensagemDeErro(e) || "Não foi possível salvar.";
  }
}

async function adicionarMembro(): Promise<void> {
  const a = albumAberto();
  const campo = $<HTMLInputElement>("#emailMembro");
  const erro = $("#compErro");
  const email = campo.value.trim().toLowerCase();
  erro.textContent = "";
  if (!a) return;
  if (!EMAIL_VALIDO.test(email)) {
    erro.textContent = "Digite um e-mail válido, como nome@gmail.com.";
    return campo.focus();
  }
  if (alb.usuario && email === alb.usuario.email.toLowerCase()) {
    erro.textContent = "Este é o seu próprio e-mail: você já tem acesso.";
    return;
  }
  if (a.membros.includes(email)) {
    erro.textContent = "Essa pessoa já tem acesso.";
    return;
  }
  if (a.membros.length >= 20) {
    erro.textContent = "O limite é de 20 pessoas por álbum.";
    return;
  }
  campo.value = "";
  await mudarMembros([...a.membros, email], `${email} agora vê o álbum.`);
}

// ---------- visualizador de fotos ----------
let visorId: string | null = null;

const indiceNoVisor = (): number => alb.fotos.findIndex((f) => f.id === visorId);

function abrirVisor(i: number): void {
  const f = alb.fotos[i];
  if (!f) return;
  visorId = f.id;
  const v = $<HTMLDialogElement>("#visor");
  if (!v.open) v.showModal();
  atualizarVisor();
}

function atualizarVisor(): void {
  const v = $<HTMLDialogElement>("#visor");
  if (!v.open || !visorId || !alb.aberto) return;
  const i = indiceNoVisor();
  if (i < 0) return v.close();
  const f = alb.fotos[i];
  const album = alb.aberto;
  const img = $<HTMLImageElement>("#visorImg");
  const baixar = $<HTMLAnchorElement>("#visorBaixar");
  const nomeArquivo = (albumAberto()?.nome || "foto").replace(/[\\/:*?"<>|]+/g, "-");
  $("#visorTxt").textContent = `${i + 1} de ${alb.fotos.length}`;
  $<HTMLButtonElement>("#visorAnterior").disabled = i === 0;
  $<HTMLButtonElement>("#visorProxima").disabled = i === alb.fotos.length - 1;
  $("#visorApagar").hidden = !(albumAberto() && albumAberto()!.dono);
  const mostrar = (dados: string): void => {
    img.src = dados;
    baixar.href = dados;
    baixar.download = `${nomeArquivo} ${i + 1}.jpg`;
  };
  const pronto = originais.get(f.id);
  if (pronto) return mostrar(pronto);
  mostrar(f.mini);
  pegarOriginal(album, f.id)
    .then((dados) => {
      if (!dados) return;
      originais.set(f.id, dados);
      if (visorId === f.id) mostrar(dados);
    })
    .catch(() => {});
}

async function apagarFotoDoVisor(): Promise<void> {
  const i = indiceNoVisor();
  const f = alb.fotos[i];
  const a = albumAberto();
  if (!f || !a) return;
  const outra = alb.fotos[i + 1] || alb.fotos[i - 1];
  visorId = outra ? outra.id : null;
  try {
    await apagarFoto(a.id, f.id, a.capa === f.mini ? (outra ? outra.mini : "") : null);
    originais.delete(f.id);
    if (!outra) $<HTMLDialogElement>("#visor").close();
    toast("Foto apagada.");
  } catch (e) {
    visorId = f.id;
    toast(mensagemDeErro(e) || "Não foi possível apagar.");
  }
}

// ---------- cliques da página Álbum e das janelas ----------
document.addEventListener("click", async (e) => {
  const el = e.target as HTMLElement;
  const pg = el.closest<HTMLElement>("[data-pagina]");
  if (pg) return irParaPagina(pg.dataset.pagina || "");
  // Clique fora da caixa fecha a janela (o próprio <dialog> é o fundo).
  if (el instanceof HTMLDialogElement && !enviando) return el.close();
  if (el.classList.contains("visorImg")) return $<HTMLDialogElement>("#visor").close();
  const b = el.closest<HTMLButtonElement>("[data-alb]");
  if (!b || b.disabled) return;
  const a = b.dataset.alb;
  try {
    if (a === "entrar") await entrarComGoogle();
    else if (a === "sair") await sairDaConta();
    else if (a === "tentar") {
      alb.iniciado = false;
      iniciarAlbum();
    } else if (a === "novo") abrirDialogo("novo");
    else if (a === "adicionar") abrirDialogo("adicionar");
    else if (a === "compartilhar") abrirCompartilhar();
    else if (a === "fecharCompartilhar") $<HTMLDialogElement>("#dialogoCompartilhar").close();
    else if (a === "tirarMembro") {
      const atual = albumAberto();
      const quem = b.dataset.email || "";
      if (atual && confirmar(b, "Tocar de novo para remover")) await mudarMembros(atual.membros.filter((m) => m !== quem), `${quem} não vê mais o álbum.`);
    } else if (a === "copiarLink") {
      const url = location.href.split("#")[0] + "#album";
      try {
        await navigator.clipboard.writeText(url);
        toast("Link copiado. A pessoa entra com a conta Google do e-mail adicionado.");
      } catch (e2) {
        window.prompt("Copie o link do álbum:", url);
      }
    }
    else if (a === "renomear") abrirDialogo("renomear");
    else if (a === "abrir") abrirAlbum(b.dataset.id || "");
    else if (a === "voltar") {
      fecharAlbum();
      renderAlbum();
    } else if (a === "apagarAlbum") {
      const atual = albumAberto();
      if (!atual || !confirmar(b, `Tocar de novo para apagar ${plural(atual.total, "foto", "fotos")}`)) return;
      b.disabled = true;
      b.textContent = "Apagando…";
      await apagarAlbum(atual.id);
      toast(`Álbum “${atual.nome}” apagado.`);
    } else if (a === "cancelar") $<HTMLDialogElement>("#dialogoAlbum").close();
    else if (a === "tirarEscolhida") {
      const [tirada] = escolhidas.splice(Number(b.dataset.i), 1);
      if (tirada) URL.revokeObjectURL(tirada.url);
      renderEscolhidas();
    } else if (a === "ver") abrirVisor(Number(b.dataset.i));
    else if (a === "anterior") abrirVisor(indiceNoVisor() - 1);
    else if (a === "proxima") abrirVisor(indiceNoVisor() + 1);
    else if (a === "fecharVisor") $<HTMLDialogElement>("#visor").close();
    else if (a === "apagarFoto") {
      if (confirmar(b, "Tocar de novo para apagar")) await apagarFotoDoVisor();
    }
  } catch (erro) {
    const msg = mensagemDeErro(erro);
    if (msg) toast(msg);
    renderAlbum();
  }
});

$<HTMLFormElement>("#formCompartilhar").addEventListener("submit", (e) => {
  e.preventDefault();
  adicionarMembro();
});
$<HTMLFormElement>("#formAlbum").addEventListener("submit", (e) => {
  e.preventDefault();
  confirmarDialogo();
});
$<HTMLDialogElement>("#dialogoAlbum").addEventListener("cancel", (e) => {
  if (enviando) e.preventDefault();
});
$<HTMLDialogElement>("#dialogoAlbum").addEventListener("close", limparEscolhidas);
$<HTMLDialogElement>("#visor").addEventListener("close", () => {
  visorId = null;
  $<HTMLImageElement>("#visorImg").removeAttribute("src");
});

$<HTMLInputElement>("#fotosAlbum").addEventListener("change", (e) => {
  const input = e.currentTarget as HTMLInputElement;
  if (input.files) juntarEscolhidas(input.files);
  input.value = "";
});
$("#escolherFotos").addEventListener("click", () => $("#fotosAlbum").click());
$("#nomeAlbum").addEventListener("input", () => ($("#dialogoErro").textContent = ""));

const areaFotos = $("#campoFotos");
areaFotos.addEventListener("dragover", (e) => {
  e.preventDefault();
  areaFotos.classList.add("arrastando");
});
areaFotos.addEventListener("dragleave", () => areaFotos.classList.remove("arrastando"));
areaFotos.addEventListener("drop", (e) => {
  e.preventDefault();
  areaFotos.classList.remove("arrastando");
  if (e.dataTransfer) juntarEscolhidas(e.dataTransfer.files);
});

document.addEventListener("keydown", (e) => {
  if (!$<HTMLDialogElement>("#visor").open) return;
  if (e.key === "ArrowLeft") abrirVisor(indiceNoVisor() - 1);
  if (e.key === "ArrowRight") abrirVisor(indiceNoVisor() + 1);
});

window.addEventListener("popstate", mostrarPagina);
