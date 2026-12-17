// ---------- chuva de conchas ao terminar um dia ----------
function festa(): void{
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 for(let i=0;i<24;i++){const c=document.createElement("i");c.className="confete";
  c.style.left=Math.random()*100+"vw";c.style.background=["#ffd66b","#e8836b","#2a9ca0","#2f7a4e"][i%4];
  c.style.animationDelay=Math.random()*.5+"s";document.body.appendChild(c);setTimeout(()=>c.remove(),2600)}
}
