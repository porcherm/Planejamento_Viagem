// ---------- mala ----------
function renderMala(): void {
  const itens = viagem.mala;
  if (editando) {
    $("#malaCard").innerHTML = `<h2>🎒 Mala</h2>
      <p class="sub">Toque no × para tirar um item da lista.</p>
      <div class="linha">${itens
        .map((n, i) => `<span class="chip">${esc(n)}<button type="button" data-a="tirarMala" data-i="${i}" aria-label="Tirar ${esc(n)}">×</button></span>`)
        .join("")}</div>
      <div class="linha novoItem"><label class="campo"><span>Novo item</span><input id="novoItem" placeholder="Ex.: Guarda-chuva" maxlength="60"></label><button type="button" data-a="porMala">➕ Adicionar</button></div>`;
    return;
  }
  const n = itens.filter((x) => naMala.has(x)).length;
  $("#malaCard").innerHTML = `<h2>🎒 Mala</h2>
    <div class="sub">${!itens.length ? "Nenhum item ainda." : n === itens.length ? "Mala pronta, pode ir 🏖️" : `${n} de ${itens.length} na mala`}</div>
    <div class="linha">${itens
      .map((x, i) => `<button data-mala="${i}" class="${naMala.has(x) ? "on" : ""}" aria-pressed="${naMala.has(x)}">${esc(x)}</button>`)
      .join("")}</div>
    <p class="sub" style="margin-top:8px">${itens.length ? "Toque no que já está na mala." : "Use ✏️ Editar viagem para montar a lista."}</p>`;
}
