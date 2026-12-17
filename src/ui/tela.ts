// ---------- estado da tela ----------
let atual = 0;
let filtro: Filtro = "todas";
let editando = false;
const abertos = new Set<string>();

const nomeDoDia = (i: number): string => viagem.dias[i].titulo || `Dia ${i + 1}`;
const diaCompleto = (d: Dia): boolean => d.paradas.length > 0 && d.paradas.every((p) => feitos.has(p.id));

function rotuloData(i: number): string {
  const dt = dataDoDia(viagem, i);
  return dt ? `${semana(dt)} ${ddmm(dt)}` : "";
}

// ---------- cabeçalho e abas ----------
function renderCabecalho(): void {
  document.title = viagem.titulo || "Planner de viagem";
  $("#titulo").textContent = viagem.titulo || "Minha viagem";
  const quando = [periodo(viagem), viagem.grupo].filter(Boolean).join(", ");
  $("#subtitulo").innerHTML = [quando && esc(quando), viagem.base && "Base: " + esc(viagem.base)].filter(Boolean).join("<br>");
}

function renderAbas(): void {
  const abas = viagem.dias.map((d, i) => {
    const icone = diaCompleto(d) ? "✅" : d.destaque ? "⭐" : "🌴";
    return `<button data-dia="${i}" class="${i === atual ? "on" : ""}" aria-pressed="${i === atual}">${icone} Dia ${i + 1}<small>${rotuloData(i) || "&nbsp;"}</small></button>`;
  });
  if (editando) abas.push(`<button type="button" class="maisDia" data-a="add" data-e="dias" data-novo="dia">➕ Dia<small>novo</small></button>`);
  const nav = $("#abas");
  nav.innerHTML = abas.join("");
  // Com muitos dias as abas rolam para o lado: centraliza a do dia aberto.
  const on = nav.querySelector<HTMLElement>("button.on");
  if (on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
}

// ---------- roteiro do dia ----------
function parada(p: Parada): string {
  const f = feitos.has(p.id);
  if ((filtro === "pendentes" && f) || (filtro === "feitas" && !f)) return "";
  const rest = p.restaurantes
    .filter((r) => r.nome || r.onde || r.pedir)
    .map((r) => `<div class="rest"><b>🍽️ ${esc(r.nome || "Restaurante")}</b>${r.onde ? `<div class="sub">${esc(r.onde)}</div>` : ""}${r.pedir ? `Sugestão: ${esc(r.pedir)}` : ""}</div>`)
    .join("");
  const mapa = p.mapa
    ? `<div class="linha"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapa)}">📍 Abrir no Google Maps</a></div>`
    : "";
  const corpo = (p.descricao ? `<p>${quebra(p.descricao)}</p>` : "") + rest + mapa;
  const titulo = p.titulo || "Parada sem nome";
  return `<div class="stop ${f ? "feito" : ""}"><input type="checkbox" data-id="${p.id}" aria-label="Concluído: ${esc(titulo)}" ${f ? "checked" : ""}>
  <details data-k="${p.id}" ${abertos.has(p.id) ? "open" : ""}><summary>${p.hora ? `<span class="hora">🕒 ${esc(p.hora)}</span>` : ""}<span class="tit">${esc(titulo)}</span>${p.tipo ? `<span class="tag ${p.tipo === "Maré baixa" ? "mare-tag" : ""}">${esc(p.tipo)}</span>` : ""}${p.distancia ? `<span class="tag km">${esc(p.distancia)}</span>` : ""}</summary>
  <div class="corpo">${corpo || '<p class="sub">Sem detalhes.</p>'}</div></details></div>`;
}

function trechos(d: Dia): string {
  if (!d.trechos.length && !d.total) return "";
  // Destaca os pontos que começam como o nome da hospedagem (as duas primeiras palavras).
  const prefixo = viagem.base.trim().split(/[\s,]+/).slice(0, 2).join(" ");
  const base = (s: string): string => (prefixo && s.startsWith(prefixo) ? "base" : "");
  const linhas = d.trechos
    .map((t, i) => {
      const repete = i > 0 && d.trechos[i - 1].para.split(" (")[0] === t.de;
      const de = repete ? "" : `<div class="ponto ${base(t.de)}"${i ? ' style="margin-top:16px"' : ""}>${esc(t.de)}</div>`;
      return `${de}<div class="leg">🚗 ${esc(t.distancia)}</div><div class="ponto ${base(t.para)}">${esc(t.para)}</div>`;
    })
    .join("");
  return `<section class="card"><h2>🚗 Trechos de carro</h2>${linhas}${d.total ? `<p class="total">Total do dia: ${esc(d.total)}</p>` : ""}</section>`;
}

function telaDia(i: number): string {
  const d = viagem.dias[i];
  const n = d.paradas.filter((p) => feitos.has(p.id)).length;
  const lista = d.paradas.length
    ? d.paradas.map(parada).join("") || '<p class="sub">Nada neste filtro</p>'
    : '<p class="sub vazio">Nenhuma parada neste dia ainda. Toque em ✏️ Editar viagem para adicionar.</p>';
  return `<section class="card">${cena(i)}${d.destaque ? `<span class="tag top">⭐ ${esc(d.destaque)}</span>` : ""}<h2>${esc(nomeDoDia(i))}</h2>${d.nota ? `<span class="tag mare-tag">${d.mareBaixa ? "🌊" : "📌"} ${esc(d.nota)}</span>` : ""}${mare(d)}
  ${d.paradas.length ? `<div class="bar"><i style="width:${(n / d.paradas.length) * 100}%"></i></div><div class="sub">${n} de ${d.paradas.length} paradas feitas</div>` : ""}</section>
  <div class="sep">🌴🥥🌴</div><div class="rota">${lista}</div>${trechos(d)}`;
}

// ---------- progresso ----------
function renderProgresso(): void {
  const ids = idsDaViagem();
  const n = ids.filter((id) => feitos.has(id)).length;
  const fr = ids.length ? n / ids.length : 0;
  $("#progTxt").textContent = ids.length ? `${n} de ${ids.length} concluídas (${Math.round(fr * 100)}%)` : "Ainda não há paradas.";
  $("#progBar").style.left = `calc(${fr * 100}% - ${fr * 40}px)`;
  $("#filtros").innerHTML = [["todas", "Todas"], ["pendentes", "Pendentes"], ["feitas", "Feitas"]]
    .map(([v, t]) => `<button data-f="${v}" class="${filtro === v ? "on" : ""}" aria-pressed="${filtro === v}">${t}</button>`)
    .join("");
}

// ---------- mapa esquemático ----------
const classeRef = (r: Referencia): string => (r.estilo === "base" ? "b" : r.estilo === "faixa" ? "estrada" : "");

function renderMapa(): void {
  const card = $("#mapaCard");
  if (editando) {
    card.hidden = false;
    card.innerHTML = editorMapa();
    return;
  }
  card.hidden = !viagem.mapaNota && !viagem.referencias.length;
  card.innerHTML = `<h2>🗺️ Mapa esquemático</h2>${viagem.mapaNota ? `<p style="font-size:.85rem">${quebra(viagem.mapaNota)}</p>` : ""}
  <div class="eixo">${viagem.referencias
    .map((r) => `<div class="${classeRef(r)}">${r.titulo ? `<b>${esc(r.titulo)}</b>${r.texto ? "<br>" : ""}` : ""}${quebra(r.texto)}</div>`)
    .join("")}</div>`;
}

// ---------- tudo ----------
function render(): void {
  atual = Math.min(atual, viagem.dias.length - 1);
  document.body.classList.toggle("editando", editando);
  $("#editar").innerHTML = editando ? "✓ Pronto" : "✏️ Editar viagem";
  $("#editar").setAttribute("aria-pressed", String(editando));
  renderCabecalho();
  renderCapa();
  renderAbas();
  const ed = $("#editorViagem");
  ed.hidden = !editando;
  ed.innerHTML = editando ? editorViagem() : "";
  $("#dia").innerHTML = editando ? editorDia(atual) : telaDia(atual);
  renderProgresso();
  renderMala();
  renderMapa();
  renderTabelas();
}
