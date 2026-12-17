"use strict";
const R = (n, p, o) => ({ n, p, o });
const DIAS = [
    { d: "23/10", s: "Sáb", nome: "Chegada + Prime Beach Carneiros", mare: "Chegada à tarde, com a maré subindo", total: "~109 km",
        paradas: [
            { id: "a1", h: "11h45", t: "Desembarque e retirada do carro", m: "Chegada", k: "Aeroporto do Recife · ~95 km até a base", x: "Pouso às 11h45. Contando desembarque, malas e locadora, a saída da região do aeroporto é por volta das 12h45–13h00.", q: "Aeroporto do Recife" },
            { id: "a2", h: "13h00 (no caminho) ou 14h30 (na chegada)", t: "Almoço rápido", m: "Deslocamento", k: "~95 km · ~1h30 a 1h45 desde o aeroporto", x: "A maré seca da manhã já foi por causa do voo: o foco do dia é estrada e instalação sem pressa.", r: [R("Mustako Restaurante", "Pé na areia, próximo à Capela de São Benedito", "Peixada pernambucana ao leite de coco ou camarão no abacaxi"), R("Jobar Restaurante", "Na Pousada Bangalôs do Gameleiro", "Peixada pernambucana ao leite de coco ou camarão no abacaxi")] },
            { id: "a3", h: "15h30", t: "Check-in e praia em frente à base", m: "Chegada", k: "Na base", x: "Acomodação no Prime Beach Carneiros e caminhada leve pela faixa de areia em frente ao condomínio no fim da tarde.", q: "Prime Beach Carneiros Tamandaré" },
            { id: "a4", h: "17h30", t: "Mercado no centro de Tamandaré", m: "Abastecimento", k: "7 km · 12 min da base", x: "Água, frutas, café da manhã e lanches para os passeios de barco, evitando preços turísticos.", q: "Supermercado centro Tamandaré PE" },
            { id: "a5", h: "19h30", t: "Jantar prático em Tamandaré", m: "Jantar", k: "Centro de Tamandaré · volta: 7 km · 12 min", r: [R("Tapera do Sabor", "Centro, excelente custo-benefício", "Casquinha de siri de entrada e camarão crocante"), R("Villa Pizza", "Tamandaré", "Pizza de carne de sol com queijo coalho")] }
        ],
        trechos: [["Aeroporto do Recife", "Prime Beach Carneiros", "~95 km · 1h35"], ["Prime Beach Carneiros", "Centro de Tamandaré (mercado/jantar)", "7 km · 12 min"], ["Centro de Tamandaré", "Prime Beach Carneiros", "7 km · 12 min"]] },
    { d: "24/10", s: "Dom", top: "Passeio 1", nome: "Piscinas Naturais de Maragogi + Antunes", mare: "Maré baixa 11h10 (0,12 m) · seca 09h10–13h10", total: "~104,3 km (118,3 km com jantar)",
        paradas: [
            { id: "b1", h: "07h30", t: "Saída pontual para Maragogi", m: "Deslocamento", k: "52,2 km · ~1h10 ao sul (PE-060 / AL-101)", x: "Horário obrigatório: o passeio é negociado na hora (sem reserva) em pleno domingo. Chegando às 08h40 no centro de Maragogi ou Barra Grande, dá tempo de estacionar (R$ 20–30), pechinchar no Pix/dinheiro para 4 adultos e pegar a primeira saída antes das excursões lotarem os barcos.", q: "Centro de Maragogi AL" },
            { id: "b2", h: "09h10 às 12h30", t: "Catamarã ou lancha nas Piscinas Naturais", m: "Maré baixa", k: "Embarque em Maragogi · 52,2 km da base", x: "Aproveita o auge da maré seca das 11h10 nos recifes (Galés ou Taocas): água cristalina e visibilidade máxima dos peixes.", q: "Piscinas naturais de Maragogi" },
            { id: "b3", h: "12h30", t: "Praia de Antunes", m: "Parada na volta", k: "7 km · 10 min de Maragogi", x: "Na AL-101 sentido Carneiros, entre à direita no acesso da Praia de Antunes para curtir o mar azul-turquesa raso sem pagar outro barco.", q: "Praia de Antunes Maragogi" },
            { id: "b4", h: "13h00", t: "Almoço pé na areia em Antunes", m: "Almoço", k: "Praia de Antunes", r: [R("Antunes Beach", "Estacionamento próprio na faixa de R$ 30", "Peixe inteiro frito com baião de dois e vinagrete"), R("Restaurante Rangai", "Antunes", "Moqueca de frutos do mar")] },
            { id: "b5", h: "16h00", t: "Retorno para Carneiros", m: "Deslocamento", k: "45,1 km · ~58 min", x: "Chegada por volta das 17h00 para banho e descanso." },
            { id: "b6", h: "19h30", t: "Jantar leve em Tamandaré", m: "Jantar", k: "Opcional: ida e volta 14 km · 24 min", r: [R("Casa da Moranga", "Tamandaré", "Moranga recheada com camarão ao catupiry"), R("Degutti Tamandaré", "Tamandaré", "Crepe de carne de sol ou tapioca recheada")] }
        ],
        trechos: [["Prime Beach Carneiros", "Centro de Maragogi (embarque)", "52,2 km · 1h10"], ["Centro de Maragogi", "Praia de Antunes (almoço)", "7 km · 10 min"], ["Praia de Antunes", "Prime Beach Carneiros", "45,1 km · 58 min"], ["Prime Beach ↔ (opcional jantar)", "Centro de Tamandaré", "14 km · 24 min"]] },
    { d: "25/10", s: "Seg", nome: "Praias das Campas e de Tamandaré", mare: "Maré baixa 11h51 (0,19 m) · seca 09h51–13h51", total: "~15 km (29 km com jantar)",
        paradas: [
            { id: "c1", h: "09h30", t: "Praia das Campas", m: "Maré baixa", k: "5 km · 10 min da base", x: "Saída sem pressa. O recuo da maré rumo às 11h51 forma piscinas naturais rasas junto aos arrecifes, acessíveis a pé pela areia.", q: "Praia das Campas Tamandaré" },
            { id: "c2", h: "12h30", t: "Almoço na orla de Tamandaré", m: "Almoço", k: "3 km · 5 min das Campas", r: [R("Mirapraia", "Orla de Tamandaré", "Arroz de camarão cremoso"), R("Solar dos Camarões", "Orla de Tamandaré", "Filé de pescada amarela grelhada com alcaparras")] },
            { id: "c3", h: "15h00", t: "Praia Central de Tamandaré e retorno", m: "Tarde livre", k: "Volta à base: 7 km · 12 min", x: "Caminhada pela Praia Central e depois descanso na piscina ou na praia em frente ao Prime Beach.", q: "Praia Central de Tamandaré" },
            { id: "c4", h: "19h30", t: "Jantar descontraído", m: "Jantar", k: "Opcional: ida e volta 14 km · 24 min", r: [R("Submarino Amarelo", "Tamandaré", "Hambúrguer artesanal ou isca de peixe com fritas"), R("Capim Bambu", "Tamandaré", "Moqueca mista")] }
        ],
        trechos: [["Prime Beach Carneiros", "Praia das Campas", "5 km · 10 min"], ["Praia das Campas", "Orla de Tamandaré (almoço)", "3 km · 5 min"], ["Orla de Tamandaré", "Prime Beach Carneiros", "7 km · 12 min"], ["Prime Beach ↔ (opcional jantar)", "Centro de Tamandaré", "14 km · 24 min"]] },
    { d: "26/10", s: "Ter", top: "Passeio 2", nome: "Ilha de Santo Aleixo (via Barra de Sirinhaém)", mare: "Maré baixa 12h29 (0,30 m) · boa 10h29–14h29", total: "~74,6 km (88,6 km com jantar)",
        paradas: [
            { id: "d1", h: "08h30", t: "Saída sentido norte (Rio Formoso / Sirinhaém)", m: "Deslocamento", k: "37,3 km · ~1h14", x: "A estrada tem trechos mais lentos. Saindo às 08h30, chega às 09h45 no píer de Barra de Sirinhaém para estacionar e fechar a lancha.", q: "Píer Barra de Sirinhaém" },
            { id: "d2", h: "10h00", t: "Lancha, mirante e Praia da Ferradura", m: "Maré baixa", k: "Travessia de 10 a 15 min", x: "Chegada à ilha, caminhada leve até o mirante e descida para a Praia da Ferradura, piscina natural fechada no pico da maré baixa das 12h29.", q: "Ilha de Santo Aleixo Sirinhaém" },
            { id: "d3", h: "12h30 (na ilha) ou 15h00 (na volta)", t: "Almoço: encomendar na chegada!", m: "Almoço", k: "Ilha ou Barra de Sirinhaém", x: "Assim que pisar na areia, às 10h15, já deixe o pedido feito no apoio local.", r: [R("JP Restaurante e Petiscaria", "Apoio na ilha · 12h30", "Peixe na brasa com macaxeira frita e arroz"), R("Bistrô da Barra", "Barra de Sirinhaém · 15h00", "Caldeirada de frutos do mar")] },
            { id: "d4", h: "15h00", t: "Retorno de lancha e estrada", m: "Deslocamento", k: "37,3 km · ~1h14", x: "Chegada em Carneiros por volta das 16h30." },
            { id: "d5", h: "19h30", t: "Jantar em Tamandaré", m: "Jantar", k: "Opcional: ida e volta 14 km · 24 min", r: [R("The House Gastrobar", "Tamandaré", "Combinado de sushi ou filé ao molho madeira"), R("João Pizzas", "Salão ou delivery no condomínio", "Pizza portuguesa ou quatro queijos")] }
        ],
        trechos: [["Prime Beach Carneiros", "Barra de Sirinhaém (lancha)", "37,3 km · 1h14"], ["Barra de Sirinhaém", "Prime Beach Carneiros", "37,3 km · 1h14"], ["Prime Beach ↔ (opcional jantar)", "Centro de Tamandaré", "14 km · 24 min"]] },
    { d: "27/10", s: "Qua", nome: "Boca da Barra / Guadalupe e retorno", mare: "Pico seco de madrugada · dia sem horário rígido", total: "~119 km",
        paradas: [
            { id: "e1", h: "09h00", t: "Manhã livre: Boca da Barra ou Guadalupe", m: "Dia livre", k: "5 a 12 km · 10 a 20 min", x: "Caminhe até o encontro do Rio Formoso com o mar (Boca da Barra) ou dirija 15 min até a tranquila Praia de Guadalupe.", q: "Praia de Guadalupe Sirinhaém" },
            { id: "e2", h: "12h00", t: "Almoço de despedida", m: "Almoço", k: "Antes da viagem de volta", r: [R("Divisa dos Carneiros", "Carneiros", "Arrumadinho de charque ou peixe frito em postas"), R("Restaurante Guadalupe", "Guadalupe", "Galinha cabidela ou ensopado de camarão")] },
            { id: "e3", h: "14h00", t: "Saída para o aeroporto", m: "Retorno", k: "~95 km · 1h35", x: "Margem segura para estrada sem imprevistos.", q: "Aeroporto do Recife" }
        ],
        trechos: [["Prime Beach Carneiros", "Praia de Guadalupe (ou Boca da Barra)", "12 km · 20 min"], ["Praia de Guadalupe", "Prime Beach Carneiros", "12 km · 20 min"], ["Prime Beach Carneiros", "Aeroporto do Recife", "~95 km · 1h35"]] }
];
// ---------- janela da maré seca (horários do PDF) ----------
const MARES = [null, ["09h10", "11h10", "13h10"], ["09h51", "11h51", "13h51"], ["10h29", "12h29", "14h29"], null];
// ---------- mala de praia ----------
const MALA = ["Protetor solar", "Chapéu ou boné", "Óculos de sol", "Toalha", "Roupa de banho", "Chinelo", "Água e lanches", "Dinheiro e Pix", "Capinha à prova d'água", "Máscara de mergulho"];
const $ = (s) => document.querySelector(s);
const IDS = DIAS.flatMap(d => d.paradas.map(p => p.id));
const CH = "roteiro-carneiros-v1";
let feitos = new Set(), atual = 0, filtro = "todas";
const abertos = new Set();
const filtrar = (a) => new Set(a.filter(i => IDS.includes(i)));
try {
    feitos = filtrar(JSON.parse(localStorage.getItem(CH) || "[]") || []);
}
catch (e) { }
const salvar = () => { try {
    localStorage.setItem(CH, JSON.stringify([...feitos]));
}
catch (e) { } };
const IC = (d) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const PIN = IC('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>');
const CARRO = IC('<path d="M19 17h2v-4l-2-1-2-5H7l-2 5-2 1v4h2M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>');
// ---------- cenas de cada dia ----------
const coqueiro = (x, e = 1) => `<g transform="translate(${x} 108) scale(${e})"><path d="M0 0q-6-28 6-48" stroke="#6d5233" stroke-width="5" fill="none"/><g fill="#2f7a4e"><path d="M6-48q-20-14-32 2q16-8 32-2"/><path d="M6-48q-6-22-28-18q18 4 28 18"/><path d="M6-48q4-24 26-20q-16 4-26 20"/><path d="M6-48q20-14 32 4q-16-10-32-4"/></g></g>`;
const barco = (x, y, vela) => `<g transform="translate(${x} ${y})"><g class="balanca">${vela ? '<path d="M22 0v-34q18 14 14 32Z" fill="#fff"/><path d="M19 0v-28q-12 12-12 28Z" fill="#fde7b5"/>' : '<path d="M12 0l8-12h16l6 12Z" fill="#fff"/>'}<path d="M0 0h50l-9 11H9Z" fill="#c2553a"/></g></g>`;
const peixe = (x, y) => `<g transform="translate(${x} ${y})"><g class="nada"><ellipse rx="8" ry="4.5" fill="#ffc94d"/><path d="M7 0l8-5v10Z" fill="#ffc94d"/><circle cx="-3" cy="-1" r="1" fill="#123"/></g></g>`;
const CENAS = [
    '<g class="voa"><path d="M60 34h46l14-14h8l-7 14h22l8-9h6l-4 11l4 8h-6l-8-7h-22l7 13h-8l-14-13H60q-9-3 0-9Z" fill="#fff"/></g>' + coqueiro(330) + coqueiro(362, .7),
    barco(150, 80, true) + peixe(60, 100) + peixe(270, 106) + peixe(300, 96),
    '<ellipse cx="120" cy="100" rx="52" ry="11" fill="#9fe3d4"/><ellipse cx="262" cy="106" rx="40" ry="8" fill="#9fe3d4"/>' + peixe(118, 100) + peixe(262, 106) + coqueiro(30) + coqueiro(368, .8),
    '<path d="M210 84q50-52 90-30t58 30Z" fill="#2f6b47"/>' + coqueiro(282, .6) + barco(80, 86, false),
    '<g transform="translate(170 40)"><path d="M0 52V24q14-4 26-22q12 18 26 22v28Z" fill="#fffdf6"/><path d="M26 2v-12M21-6h10" stroke="#5c3a20" stroke-width="2"/><path d="M19 52V38a7 7 0 0 1 14 0v14Z" fill="#6b4526"/></g>' + coqueiro(70) + coqueiro(330, .8)
];
const cena = (i) => `<svg class="cena" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Toque para ver o sol se mexer"><rect width="400" height="120" fill="#bfe3ea"/><circle class="sol" cx="${40 + i * 80}" cy="30" r="17" fill="#ffd66b"/><rect y="76" width="400" height="44" fill="#1f8a94"/><path class="onda" d="M-40 80q20-8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0v8H-40Z" fill="#2a9ca0"/><path d="M0 108q100-12 200 0t200-4v16H0Z" fill="#efd9a8"/>${CENAS[i]}</svg>`;
const mare = (i) => {
    const m = MARES[i];
    if (!m)
        return "";
    return `<div class="mare"><div class="faixa"><span></span></div><div class="horas"><span>${m[0]}</span><b>${m[1]} mais seca</b><span>${m[2]}</span></div></div>`;
};
const CM = "roteiro-carneiros-mala";
let mala = new Set();
try {
    mala = new Set(JSON.parse(localStorage.getItem(CM) || "[]"));
}
catch (e) { }
function renderMala() {
    $("#itens").innerHTML = MALA.map((n, i) => `<button data-mala="${i}" class="${mala.has(n) ? "on" : ""}" aria-pressed="${mala.has(n)}">${n}</button>`).join("");
    $("#malaTxt").textContent = mala.size === MALA.length ? "Mala pronta, pode ir pra praia 🏖️" : `${mala.size} de ${MALA.length} na mala`;
}
// ---------- chuva de conchas ao terminar um dia ----------
function festa() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
    for (let i = 0; i < 24; i++) {
        const c = document.createElement("i");
        c.className = "confete";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = ["#ffd66b", "#e8836b", "#2a9ca0", "#2f7a4e"][i % 4];
        c.style.animationDelay = Math.random() * .5 + "s";
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 2600);
    }
}
function parada(p) {
    const f = feitos.has(p.id);
    if ((filtro === "pendentes" && f) || (filtro === "feitas" && !f))
        return "";
    const rest = (p.r || []).map(r => `<div class="rest"><b>🍽️ ${r.n}</b><div class="sub">${r.p}</div>Sugestão: ${r.o}</div>`).join("");
    const mapa = p.q ? `<div class="linha"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.q)}">📍 Abrir no Google Maps</a></div>` : "";
    return `<div class="stop ${f ? "feito" : ""}"><input type="checkbox" data-id="${p.id}" aria-label="Concluído: ${p.t}" ${f ? "checked" : ""}>
 <details data-k="${p.id}" ${abertos.has(p.id) ? "open" : ""}><summary><span class="hora">🕒 ${p.h}</span><span class="tit">${p.t}</span><span class="tag ${p.m === "Maré baixa" ? "mare-tag" : ""}">${p.m}</span><span class="tag km">${p.k}</span></summary>
 <div class="corpo">${p.x ? `<p>${p.x}</p>` : ""}${rest}${mapa}</div></details></div>`;
}
function render() {
    const d = DIAS[atual];
    $("#abas").innerHTML = DIAS.map((x, i) => { const ok = x.paradas.every(p => feitos.has(p.id)); return `<button data-dia="${i}" class="${i === atual ? "on" : ""}" aria-pressed="${i === atual}">${ok ? "✅" : x.top ? "⭐" : "🌴"} Dia ${i + 1}<small>${x.s} ${x.d}</small></button>`; }).join("");
    const n = d.paradas.filter(p => feitos.has(p.id)).length;
    const lista = d.paradas.map(parada).join("") || '<p class="sub">Nada neste filtro</p>';
    const mapa = d.trechos.map((t, i) => `${i === 0 || d.trechos[i - 1][1].split(" (")[0] !== t[0] ? `<div class="ponto ${t[0].startsWith("Prime") ? "base" : ""}"${i ? ' style="margin-top:16px"' : ""}>${t[0]}</div>` : ""}<div class="leg">🚗 ${t[2]}</div><div class="ponto ${t[1].startsWith("Prime") ? "base" : ""}">${t[1]}</div>`).join("");
    $("#dia").innerHTML = `<section class="card">${cena(atual)}${d.top ? `<span class="tag top">⭐ ${d.top}</span>` : ""}<h2>${d.nome}</h2><span class="tag mare-tag">🌊 ${d.mare}</span>${mare(atual)}<div class="bar"><i style="width:${n / d.paradas.length * 100}%"></i></div><div class="sub">${n} de ${d.paradas.length} paradas feitas</div></section>
 <div class="sep">🌴🥥🌴</div><div class="rota">${lista}</div>
 <section class="card"><h2>🚗 Trechos de carro</h2>${mapa}<p class="total">Total do dia: ${d.total}</p></section>`;
    $("#progTxt").textContent = `${feitos.size} de ${IDS.length} concluídas (${Math.round(feitos.size / IDS.length * 100)}%)`;
    $("#progBar").style.left = `calc(${feitos.size / IDS.length * 100}% - ${feitos.size / IDS.length * 40}px)`;
    $("#filtros").innerHTML = [["todas", "Todas"], ["pendentes", "Pendentes"], ["feitas", "Feitas"]].map(([v, t]) => `<button data-f="${v}" class="${filtro === v ? "on" : ""}">${t}</button>`).join("");
}
$("#mares").innerHTML = "<tr><th>Data</th><th>Destino</th><th>Saída</th><th>Estrada (ida)</th><th>Maré baixa diurna</th></tr>" + [
    ["23/10 (Sáb)", "Chegada + Prime Beach", "Voo 11h45", "Aeroporto → Carneiros (~1h30)", "Chegada à tarde (subindo)"],
    ["24/10 (Dom)", "Maragogi + Antunes", "07h30", "~52,2 km · ~1h10 (Sul)", "11h10 (0,12 m)"],
    ["25/10 (Seg)", "Campas e Tamandaré", "09h30", "~5 a 8 km · 10–15 min", "11h51 (0,19 m)"],
    ["26/10 (Ter)", "Ilha de Santo Aleixo", "08h30", "~37,3 km · ~1h14 (Norte)", "12h29 (0,30 m)"],
    ["27/10 (Qua)", "Boca da Barra / Guadalupe", "09h00", "~5 a 12 km · 10–20 min", "Madrugada (dia livre)"]
].map(l => "<tr>" + l.map(c => `<td>${c}</td>`).join("") + "</tr>").join("");
$("#gastro").innerHTML = "<tr><th>Restaurante</th><th>Onde fica</th><th>Melhor momento</th><th>Destaque</th></tr>" + [
    ["Tapera do Sabor", "Centro de Tamandaré", "Jantar (Dias 1 ou 3)", "Ótimo custo-benefício, casquinha de siri e camarão crocante"],
    ["Mustako / Jobar", "Praia dos Carneiros", "Almoço (Dia 1)", "Pé na areia sem exigir day use caro"],
    ["Antunes Beach", "Praia de Antunes (AL)", "Almoço (Dia 2)", "Estrutura organizada, frutos do mar"],
    ["Mirapraia / Solar", "Orla de Tamandaré", "Almoço (Dia 3)", "Frente-mar tranquilo, bem servido e preço justo"],
    ["Casa da Moranga", "Tamandaré", "Jantar (Dia 2 ou 4)", "Morangas recheadas com camarão ou carne"],
    ["Apoio na Ilha / Bistrô", "Sto. Aleixo / Sirinhaém", "Almoço (Dia 4)", "Encomendar o peixe na chegada à ilha"]
].map(l => "<tr>" + l.map(c => `<td>${c}</td>`).join("") + "</tr>").join("");
document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b)
        return;
    if (b.dataset.dia !== undefined) {
        atual = +b.dataset.dia;
        render();
        $("#dia").scrollIntoView({ behavior: "smooth" });
    }
    if (b.dataset.f) {
        filtro = b.dataset.f;
        render();
    }
});
document.addEventListener("change", e => {
    const c = e.target, id = c.dataset.id;
    if (!id)
        return;
    c.checked ? feitos.add(id) : feitos.delete(id);
    salvar();
    render();
    if (c.checked && DIAS[atual].paradas.every(p => feitos.has(p.id)))
        festa();
});
document.addEventListener("toggle", e => { const det = e.target, k = det.dataset && det.dataset.k; if (k)
    det.open ? abertos.add(k) : abertos.delete(k); }, true);
async function copiar(txt) {
    const m = $("#manual");
    m.hidden = true;
    try {
        await navigator.clipboard.writeText(txt);
        $("#aviso").textContent = "Copiado! Agora é só colar no WhatsApp 🌴";
    }
    catch (e) {
        m.hidden = false;
        m.value = txt;
        m.select();
        let ok = false;
        try {
            ok = document.execCommand("copy");
        }
        catch (_) { }
        $("#aviso").textContent = ok ? "Copiado" : "Selecione o texto abaixo e copie.";
    }
}
$("#copiar").onclick = () => {
    let t = `*Carneiros, Maragogi e Santo Aleixo*\nProgresso: ${feitos.size}/${IDS.length}\n`;
    DIAS.forEach((d, i) => { t += `\n*Dia ${i + 1} (${d.d}) ${d.nome}*\n` + d.paradas.map(p => `${feitos.has(p.id) ? "✅" : "⬜"} ${p.h} ${p.t}`).join("\n") + "\n"; });
    copiar(t);
};
let armado;
$("#reset").onclick = e => {
    const b = e.currentTarget;
    if (!armado) {
        b.textContent = "Tocar de novo para zerar";
        armado = window.setTimeout(() => { armado = undefined; b.textContent = "Zerar"; }, 3000);
        return;
    }
    clearTimeout(armado);
    armado = undefined;
    b.textContent = "Zerar";
    feitos.clear();
    salvar();
    render();
};
if (window.top === window.self && location.protocol.startsWith("http")) {
    $("#link").hidden = false;
    $("#link").onclick = () => copiar(location.href.split("#")[0] + "#p=" + [...feitos].join("."));
}
function lerLink() {
    if (!location.hash.startsWith("#p="))
        return;
    const novo = filtrar(location.hash.slice(3).split("."));
    $("#receber").hidden = false;
    const fim = () => { $("#receber").hidden = true; history.replaceState(null, "", location.pathname + location.search); };
    $("#sim").onclick = () => { feitos = novo; salvar(); fim(); render(); };
    $("#nao").onclick = fim;
}
window.addEventListener("hashchange", lerLink);
lerLink();
document.addEventListener("click", e => {
    const el = e.target;
    const b = el.closest("[data-mala]");
    if (b) {
        const n = MALA[Number(b.dataset.mala)];
        mala.has(n) ? mala.delete(n) : mala.add(n);
        try {
            localStorage.setItem(CM, JSON.stringify([...mala]));
        }
        catch (_) { }
        renderMala();
    }
    const c = el.closest(".cena");
    if (c)
        c.classList.toggle("tarde");
});
(() => {
    const h = new Date(), n = Math.round((Date.UTC(2027, 9, 23) - Date.UTC(h.getFullYear(), h.getMonth(), h.getDate())) / 864e5);
    $("#conta").innerHTML = n > 1 ? `Faltam<b>${n}</b>dias para 23 de outubro de 2027` : n === 1 ? "Falta<b>1</b>dia" : n === 0 ? "<b>É hoje</b>Boa viagem" : n >= -4 ? "<b>Chegou</b>Estamos viajando" : "<b>Fim</b>Que viagem boa";
    $("#iniciar").onclick = () => { $("#capa").hidden = true; document.body.style.overflow = ""; scrollTo(0, 0); };
})();
// Início da página
render();
renderMala();
