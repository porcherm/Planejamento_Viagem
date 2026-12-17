// ---------- faixa da maré seca: 2 h antes e 2 h depois da maré mais baixa ----------
const mare = (d: Dia): string =>
  d.mareBaixa
    ? `<div class="mare"><div class="faixa"><span></span></div><div class="horas"><span>${somarHora(d.mareBaixa, -120)}</span><b>${formatarHora(d.mareBaixa)} mais seca</b><span>${somarHora(d.mareBaixa, 120)}</span></div></div>`
    : "";
