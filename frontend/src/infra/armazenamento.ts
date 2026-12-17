const IDS=DIAS.flatMap(d=>d.paradas.map(p=>p.id));
const CH="roteiro-carneiros-v1";
let feitos=new Set<string>(),atual=0,filtro: Filtro="todas";
const abertos=new Set<string>();
const filtrar=(a: string[]): Set<string>=>new Set(a.filter(i=>IDS.includes(i)));
try{feitos=filtrar(JSON.parse(localStorage.getItem(CH) || "[]")||[])}catch(e){}
const salvar=(): void=>{try{localStorage.setItem(CH,JSON.stringify([...feitos]))}catch(e){}};
