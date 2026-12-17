const mare=(i: number): string=>{const m=MARES[i];if(!m)return"";
 return `<div class="mare"><div class="faixa"><span></span></div><div class="horas"><span>${m[0]}</span><b>${m[1]} mais seca</b><span>${m[2]}</span></div></div>`};
