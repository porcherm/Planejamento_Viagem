// ---------- recados: balões de conversa no cabeçalho ----------
// O balão de baixo é onde se escreve. Enter confirma e cria um balão com o recado;
// tocar num recado mostra um xizinho para excluí-lo. Tudo fica no navegador.
interface Recado {
  id: string;
  texto: string;
}
const CHAVE_RECADOS = "recados-balao";
const CHAVE_RECADO_ANTIGO = "recado-balao-1";
const LIMITE_TEXTO = 140;
const LIMITE_RECADOS = 6;

function lerRecados(): Recado[] {
  try {
    const bruto = JSON.parse(localStorage.getItem(CHAVE_RECADOS) ?? "[]");
    if (!Array.isArray(bruto)) return [];
    return bruto
      .filter((r) => r && typeof r.id === "string" && typeof r.texto === "string")
      .slice(0, LIMITE_RECADOS);
  } catch {
    return [];
  }
}

function salvarRecados(lista: Recado[]): void {
  try {
    localStorage.setItem(CHAVE_RECADOS, JSON.stringify(lista));
  } catch {
    /* sem armazenamento: os recados funcionam, só não ficam guardados */
  }
}

function iniciarRecados(): void {
  const lista = document.querySelector<HTMLElement>("#recadosLista");
  const txt = document.querySelector<HTMLElement>("#balaoTxt");
  if (!lista || !txt) return;

  let recados = lerRecados();
  // o texto único da primeira versão vira o primeiro recado
  try {
    const antigo = (localStorage.getItem(CHAVE_RECADO_ANTIGO) ?? "").trim();
    if (antigo && recados.length === 0) {
      recados = [{ id: "antigo", texto: antigo.slice(0, LIMITE_TEXTO) }];
      salvarRecados(recados);
    }
    localStorage.removeItem(CHAVE_RECADO_ANTIGO);
  } catch {
    /* ignora */
  }
  let novoId = "";

  const desenhar = (): void => {
    lista.replaceChildren(
      ...recados.map((r) => {
        const balao = document.createElement("div");
        balao.className = "balao msg" + (r.id === novoId ? " novo" : "");
        balao.dataset.id = r.id;
        balao.tabIndex = 0;
        const texto = document.createElement("span");
        texto.className = "msgTxt";
        texto.textContent = r.texto;
        const xis = document.createElement("button");
        xis.type = "button";
        xis.className = "xis";
        xis.setAttribute("aria-label", "Excluir recado");
        xis.textContent = "×";
        balao.append(texto, xis);
        return balao;
      }),
    );
    const cheio = recados.length >= LIMITE_RECADOS;
    txt.dataset.vazio = cheio ? "Limite de recados: exclua um para escrever" : "Toque aqui e escreva um recado";
    txt.contentEditable = cheio ? "false" : "true";
  };

  const limparSelecao = (): void => {
    lista.querySelectorAll(".msg.sel").forEach((el) => el.classList.remove("sel"));
  };
  const alternar = (msg: HTMLElement): void => {
    const estava = msg.classList.contains("sel");
    limparSelecao();
    if (!estava) msg.classList.add("sel");
  };

  const confirmar = (): void => {
    const texto = (txt.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, LIMITE_TEXTO);
    if (!texto || recados.length >= LIMITE_RECADOS) return;
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    recados.push({ id, texto });
    novoId = id;
    salvarRecados(recados);
    txt.textContent = "";
    desenhar();
    txt.blur();
  };

  // clique num recado: mostra ou esconde o xizinho; clique no xis: exclui
  lista.addEventListener("click", (e) => {
    const alvo = e.target as HTMLElement;
    const msg = alvo.closest<HTMLElement>(".msg");
    if (!msg) return;
    e.stopPropagation();
    if (alvo.closest(".xis")) {
      recados = recados.filter((r) => r.id !== msg.dataset.id);
      novoId = "";
      salvarRecados(recados);
      desenhar();
      return;
    }
    alternar(msg);
  });
  lista.addEventListener("keydown", (e) => {
    const alvo = e.target as HTMLElement;
    if (alvo.classList.contains("msg") && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      alternar(alvo);
    }
    if (e.key === "Escape") limparSelecao();
  });
  // clicar em qualquer outro lugar esconde o xizinho
  document.addEventListener("click", (e) => {
    if (!(e.target as HTMLElement).closest(".msg")) limparSelecao();
  });

  // escrita: limite de caracteres, texto puro e Enter para confirmar
  txt.addEventListener("input", () => {
    const texto = txt.textContent ?? "";
    if (texto.length > LIMITE_TEXTO) {
      txt.textContent = texto.slice(0, LIMITE_TEXTO);
      const sel = window.getSelection();
      if (sel) { sel.selectAllChildren(txt); sel.collapseToEnd(); }
    }
  });
  txt.addEventListener("paste", (e) => {
    e.preventDefault();
    const puro = e.clipboardData?.getData("text/plain") ?? "";
    document.execCommand("insertText", false, puro.replace(/\s+/g, " "));
  });
  txt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); confirmar(); }
  });
  // teclados de celular que não mandam a tecla Enter
  txt.addEventListener("beforeinput", (e) => {
    if (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak") {
      e.preventDefault();
      confirmar();
    }
  });

  desenhar();
}
iniciarRecados();
