(()=>{const h=new Date(),n=Math.round((Date.UTC(2027,9,23)-Date.UTC(h.getFullYear(),h.getMonth(),h.getDate()))/864e5);
$("#conta").innerHTML=n>1?`Faltam<b>${n}</b>dias para 23 de outubro de 2027`:n===1?"Falta<b>1</b>dia":n===0?"<b>É hoje</b>Boa viagem":n>=-4?"<b>Chegou</b>Estamos viajando":"<b>Fim</b>Que viagem boa";
$("#iniciar").onclick=()=>{$("#capa").hidden=true;document.body.style.overflow="";scrollTo(0,0)};})();
