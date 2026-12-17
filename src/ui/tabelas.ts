// ---------- tabelas de resumo, montadas a partir dos dias ----------
const tabela = (cabecalho: string[], linhas: string[][]): string =>
  "<tr>" + cabecalho.map((c) => `<th>${esc(c)}</th>`).join("") + "</tr>" +
  linhas.map((l) => "<tr>" + l.map((c) => `<td>${esc(c)}</td>`).join("") + "</tr>").join("");

function renderTabelas(): void {
  const temMare = viagem.dias.some((d) => d.mareBaixa);
  $("#resumoTit").textContent = temMare ? "🌊 Marés e deslocamentos" : "📅 Resumo dos dias";
  const cab = ["Data", "Dia", "Saída", "Primeiro trecho", "Total"].concat(temMare ? ["Maré baixa"] : []);
  const linhas = viagem.dias.map((d, i) => {
    const dt = dataDoDia(viagem, i);
    return [
      dt ? `${ddmm(dt)} (${semana(dt)})` : `Dia ${i + 1}`,
      d.titulo || `Dia ${i + 1}`,
      d.paradas[0]?.hora || "",
      d.trechos[0]?.distancia || "",
      d.total,
    ].concat(temMare ? [d.mareBaixa ? formatarHora(d.mareBaixa) : "—"] : []);
  });
  $("#mares").innerHTML = tabela(cab, linhas);
  $("#notaMare").hidden = !temMare;

  const restaurantes = viagem.dias.flatMap((d, i) =>
    d.paradas.flatMap((p) =>
      p.restaurantes.filter((r) => r.nome.trim()).map((r) => [r.nome, r.onde, `${p.tipo || p.titulo || "Parada"} (Dia ${i + 1})`, r.pedir])
    )
  );
  $("#gastro").innerHTML = tabela(["Restaurante", "Onde fica", "Quando", "Sugestão"], restaurantes);
  $("#gastroCard").hidden = !restaurantes.length;
}
