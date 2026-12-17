// ---------- capa com a contagem regressiva ----------
function renderCapa(): void {
  $("#boasVindas").textContent = viagem.boasVindas || "Bem-vindos à nossa viagem!";
  const inicio = dataDoDia(viagem, 0);
  const conta = $("#conta");
  if (!inicio) {
    conta.innerHTML = "";
    return;
  }
  const h = new Date();
  const n = Math.round(
    (Date.UTC(inicio.getFullYear(), inicio.getMonth(), inicio.getDate()) - Date.UTC(h.getFullYear(), h.getMonth(), h.getDate())) / 864e5
  );
  const ultimo = viagem.dias.length - 1;
  conta.innerHTML =
    n > 1 ? `Faltam<b>${n}</b>dias para ${porExtenso(inicio, true)}`
    : n === 1 ? "Falta<b>1</b>dia"
    : n === 0 ? "<b>É hoje</b>Boa viagem"
    : n >= -ultimo ? "<b>Chegou</b>Estamos viajando"
    : "<b>Fim</b>Que viagem boa";
}

function fecharCapa(editar: boolean): void {
  $("#capa").hidden = true;
  document.body.style.overflow = "";
  editando = editar;
  render();
  scrollTo(0, 0);
}
