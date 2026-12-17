function parada(p: Parada): string{
 const f=feitos.has(p.id);
 if((filtro==="pendentes"&&f)||(filtro==="feitas"&&!f))return"";
 const rest=(p.r||[]).map(r=>`<div class="rest"><b>🍽️ ${r.n}</b><div class="sub">${r.p}</div>Sugestão: ${r.o}</div>`).join("");
 const mapa=p.q?`<div class="linha"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.q)}">📍 Abrir no Google Maps</a></div>`:"";
 return `<div class="stop ${f?"feito":""}"><input type="checkbox" data-id="${p.id}" aria-label="Concluído: ${p.t}" ${f?"checked":""}>
 <details data-k="${p.id}" ${abertos.has(p.id)?"open":""}><summary><span class="hora">🕒 ${p.h}</span><span class="tit">${p.t}</span><span class="tag ${p.m==="Maré baixa"?"mare-tag":""}">${p.m}</span><span class="tag km">${p.k}</span></summary>
 <div class="corpo">${p.x?`<p>${p.x}</p>`:""}${rest}${mapa}</div></details></div>`;
}
function render(): void{
 const d=DIAS[atual];
 $("#abas").innerHTML=DIAS.map((x,i)=>{const ok=x.paradas.every(p=>feitos.has(p.id));return `<button data-dia="${i}" class="${i===atual?"on":""}" aria-pressed="${i===atual}">${ok?"✅":x.top?"⭐":"🌴"} Dia ${i+1}<small>${x.s} ${x.d}</small></button>`}).join("");
 const n=d.paradas.filter(p=>feitos.has(p.id)).length;
 const lista=d.paradas.map(parada).join("")||'<p class="sub">Nada neste filtro</p>';
 const mapa=d.trechos.map((t,i)=>`${i===0||d.trechos[i-1][1].split(" (")[0]!==t[0]?`<div class="ponto ${t[0].startsWith("Prime")?"base":""}"${i?' style="margin-top:16px"':""}>${t[0]}</div>`:""}<div class="leg">🚗 ${t[2]}</div><div class="ponto ${t[1].startsWith("Prime")?"base":""}">${t[1]}</div>`).join("");
 $("#dia").innerHTML=`<section class="card">${cena(atual)}${d.top?`<span class="tag top">⭐ ${d.top}</span>`:""}<h2>${d.nome}</h2><span class="tag mare-tag">🌊 ${d.mare}</span>${mare(atual)}<div class="bar"><i style="width:${n/d.paradas.length*100}%"></i></div><div class="sub">${n} de ${d.paradas.length} paradas feitas</div></section>
 <div class="sep">🌴🥥🌴</div><div class="rota">${lista}</div>
 <section class="card"><h2>🚗 Trechos de carro</h2>${mapa}<p class="total">Total do dia: ${d.total}</p></section>`;
 $("#progTxt").textContent=`${feitos.size} de ${IDS.length} concluídas (${Math.round(feitos.size/IDS.length*100)}%)`;
 $("#progBar").style.left=`calc(${feitos.size/IDS.length*100}% - ${feitos.size/IDS.length*40}px)`;
 $("#filtros").innerHTML=[["todas","Todas"],["pendentes","Pendentes"],["feitas","Feitas"]].map(([v,t])=>`<button data-f="${v}" class="${filtro===v?"on":""}">${t}</button>`).join("");
}
