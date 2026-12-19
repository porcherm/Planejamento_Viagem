// ---------- cenas de cada dia ----------
const coqueiro=(x: number,e=1): string=>`<g transform="translate(${x} 108) scale(${e})"><path d="M0 0q-6-28 6-48" stroke="#6d5233" stroke-width="5" fill="none"/><g fill="#2f7a4e"><path d="M6-48q-20-14-32 2q16-8 32-2"/><path d="M6-48q-6-22-28-18q18 4 28 18"/><path d="M6-48q4-24 26-20q-16 4-26 20"/><path d="M6-48q20-14 32 4q-16-10-32-4"/></g></g>`;
const barco=(x: number,y: number,vela: boolean): string=>`<g transform="translate(${x} ${y})"><g class="balanca">${vela?'<path d="M22 0v-34q18 14 14 32Z" fill="#fff"/><path d="M19 0v-28q-12 12-12 28Z" fill="#fde7b5"/>':'<path d="M12 0l8-12h16l6 12Z" fill="#fff"/>'}<path d="M0 0h50l-9 11H9Z" fill="#c2553a"/></g></g>`;
const peixe=(x: number,y: number): string=>`<g transform="translate(${x} ${y})"><g class="nada"><ellipse rx="8" ry="4.5" fill="#ffc94d"/><path d="M7 0l8-5v10Z" fill="#ffc94d"/><circle cx="-3" cy="-1" r="1" fill="#123"/></g></g>`;
// Avião de perfil com o bico para a direita. O grupo de fora dá a posição parada;
// o .voa atravessa o céu e o .balanca sobe e desce de leve.
const janelas=[-20,-15,-10,-5,0,5,10,15,20].map(x=>`<circle cx="${x}" cy="-1" r="1.2"/>`).join("");
const aviao=`<g transform="translate(150 32) rotate(-3) scale(.9)"><g class="voa"><g class="balanca">
<defs><linearGradient id="rastro" x1="1" x2="0"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path d="M-38-2h-70M-36 3h-50" stroke="url(#rastro)" stroke-width="2.2" stroke-linecap="round"/>
<path d="M2-4-8-13h5L8-4Z" fill="#c9dbe0"/>
<path d="M-32-5H24c8 0 13 3 14 6c-1 3-6 4-14 4H-26l-8-6Z" fill="#fff"/>
<path d="M-26 5H24c8 0 13-1 14-4c-4 2-9 2-14 2H-29Z" fill="#dbe8ec"/>
<rect x="-30" y="2" width="54" height="1.6" rx=".8" fill="#0a8794"/>
<path d="M-33-4-39-18h6l11 13Z" fill="#e8836b"/>
<path d="M-31 0-39 4h5l10-3Z" fill="#c9dbe0"/>
<path d="M29-3.2c4 0 6.5 1.4 7.6 3.2H29Z" fill="#173f45"/>
<g fill="#173f45" opacity=".75">${janelas}</g>
<path d="M-2 2-16 15h6L10 3Z" fill="#eef4f6"/>
<rect x="-11" y="5" width="14" height="6" rx="3" fill="#a9c2c9"/>
<ellipse cx="2.4" cy="8" rx="1.4" ry="2.7" fill="#173f45"/>
<rect x="-10" y="7.4" width="10" height="1.3" rx=".65" fill="#0a8794"/>
</g></g></g>`;
const CENAS: string[]=[
 aviao+coqueiro(330)+coqueiro(362,.7),
 barco(150,80,true)+peixe(60,100)+peixe(270,106)+peixe(300,96),
 '<ellipse cx="120" cy="100" rx="52" ry="11" fill="#9fe3d4"/><ellipse cx="262" cy="106" rx="40" ry="8" fill="#9fe3d4"/>'+peixe(118,100)+peixe(262,106)+coqueiro(30)+coqueiro(368,.8),
 '<path d="M210 84q50-52 90-30t58 30Z" fill="#2f6b47"/>'+coqueiro(282,.6)+barco(80,86,false),
 '<g transform="translate(170 40)"><path d="M0 52V24q14-4 26-22q12 18 26 22v28Z" fill="#fffdf6"/><path d="M26 2v-12M21-6h10" stroke="#5c3a20" stroke-width="2"/><path d="M19 52V38a7 7 0 0 1 14 0v14Z" fill="#6b4526"/></g>'+coqueiro(70)+coqueiro(330,.8)
];
// Com mais de cinco dias, as cenas se repetem.
const cena=(dia: number): string=>{const i=dia%CENAS.length;return `<svg class="cena" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Toque para ver o sol se mexer"><rect width="400" height="120" fill="#bfe3ea"/><circle class="sol" cx="${40+i*80}" cy="30" r="17" fill="#ffd66b"/><rect y="76" width="400" height="44" fill="#1f8a94"/><path class="onda" d="M-40 80q20-8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0v8H-40Z" fill="#2a9ca0"/><path d="M0 108q100-12 200 0t200-4v16H0Z" fill="#efd9a8"/><path d="M0 108q100-12 200 0t200-4v16H0Z" fill="url(#graosAreia)"/><path d="M0 108q100-12 200 0t200-4" fill="none" stroke="#c9a468" stroke-width="1.6" opacity=".5"/>${CENAS[i]}</svg>`};
