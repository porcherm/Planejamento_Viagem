document.addEventListener("click",e=>{const b=(e.target as HTMLElement).closest("button");if(!b)return;
 if(b.dataset.dia!==undefined){atual=+b.dataset.dia;render();$("#dia").scrollIntoView({behavior:"smooth"});}
 if(b.dataset.f){filtro=b.dataset.f as Filtro;render();}});
document.addEventListener("change",e=>{const c=e.target as HTMLInputElement,id=c.dataset.id;if(!id)return;c.checked?feitos.add(id):feitos.delete(id);salvar();render();
 if(c.checked&&DIAS[atual].paradas.every(p=>feitos.has(p.id)))festa();});
document.addEventListener("toggle",e=>{const det=e.target as HTMLDetailsElement,k=det.dataset&&det.dataset.k;if(k)det.open?abertos.add(k):abertos.delete(k)},true);

async function copiar(txt: string): Promise<void>{
 const m=$<HTMLTextAreaElement>("#manual");m.hidden=true;
 try{await navigator.clipboard.writeText(txt);$("#aviso").textContent="Copiado! Agora é só colar no WhatsApp 🌴"}
 catch(e){m.hidden=false;m.value=txt;m.select();let ok=false;try{ok=document.execCommand("copy")}catch(_){}
  $("#aviso").textContent=ok?"Copiado":"Selecione o texto abaixo e copie."}
}
$("#copiar").onclick=()=>{let t=`*Carneiros, Maragogi e Santo Aleixo*\nProgresso: ${feitos.size}/${IDS.length}\n`;
 DIAS.forEach((d,i)=>{t+=`\n*Dia ${i+1} (${d.d}) ${d.nome}*\n`+d.paradas.map(p=>`${feitos.has(p.id)?"✅":"⬜"} ${p.h} ${p.t}`).join("\n")+"\n"});copiar(t)};
let armado: number | undefined;
$("#reset").onclick=e=>{const b=e.currentTarget as HTMLButtonElement;if(!armado){b.textContent="Tocar de novo para zerar";armado=window.setTimeout(()=>{armado=undefined;b.textContent="Zerar"},3000);return}
 clearTimeout(armado);armado=undefined;b.textContent="Zerar";feitos.clear();salvar();render()};
if(window.top===window.self&&location.protocol.startsWith("http")){
 $("#link").hidden=false;
 $("#link").onclick=()=>copiar(location.href.split("#")[0]+"#p="+[...feitos].join("."));
}
function lerLink(): void{
 if(!location.hash.startsWith("#p="))return;
 const novo=filtrar(location.hash.slice(3).split("."));
 $("#receber").hidden=false;
 const fim=()=>{$("#receber").hidden=true;history.replaceState(null,"",location.pathname+location.search)};
 $("#sim").onclick=()=>{feitos=novo;salvar();fim();render()};$("#nao").onclick=fim;
}
window.addEventListener("hashchange",lerLink);lerLink();




document.addEventListener("click",e=>{const el=e.target as Element;
 const b=el.closest<HTMLElement>("[data-mala]");
 if(b){const n=MALA[Number(b.dataset.mala)];mala.has(n)?mala.delete(n):mala.add(n);try{localStorage.setItem(CM,JSON.stringify([...mala]))}catch(_){}renderMala();}
 const c=el.closest(".cena");if(c)c.classList.toggle("tarde");});
