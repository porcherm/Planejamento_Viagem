const CM="roteiro-carneiros-mala";
let mala=new Set<string>();
try{mala=new Set<string>(JSON.parse(localStorage.getItem(CM)||"[]"))}catch(e){}
function renderMala(): void{
 $("#itens").innerHTML=MALA.map((n,i)=>`<button data-mala="${i}" class="${mala.has(n)?"on":""}" aria-pressed="${mala.has(n)}">${n}</button>`).join("");
 $("#malaTxt").textContent=mala.size===MALA.length?"Mala pronta, pode ir pra praia 🏖️":`${mala.size} de ${MALA.length} na mala`;
}
