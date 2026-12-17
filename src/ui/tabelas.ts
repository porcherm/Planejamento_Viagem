$("#mares").innerHTML="<tr><th>Data</th><th>Destino</th><th>Saída</th><th>Estrada (ida)</th><th>Maré baixa diurna</th></tr>"+[
["23/10 (Sáb)","Chegada + Prime Beach","Voo 11h45","Aeroporto → Carneiros (~1h30)","Chegada à tarde (subindo)"],
["24/10 (Dom)","Maragogi + Antunes","07h30","~52,2 km · ~1h10 (Sul)","11h10 (0,12 m)"],
["25/10 (Seg)","Campas e Tamandaré","09h30","~5 a 8 km · 10–15 min","11h51 (0,19 m)"],
["26/10 (Ter)","Ilha de Santo Aleixo","08h30","~37,3 km · ~1h14 (Norte)","12h29 (0,30 m)"],
["27/10 (Qua)","Boca da Barra / Guadalupe","09h00","~5 a 12 km · 10–20 min","Madrugada (dia livre)"]].map(l=>"<tr>"+l.map(c=>`<td>${c}</td>`).join("")+"</tr>").join("");
$("#gastro").innerHTML="<tr><th>Restaurante</th><th>Onde fica</th><th>Melhor momento</th><th>Destaque</th></tr>"+[
["Tapera do Sabor","Centro de Tamandaré","Jantar (Dias 1 ou 3)","Ótimo custo-benefício, casquinha de siri e camarão crocante"],
["Mustako / Jobar","Praia dos Carneiros","Almoço (Dia 1)","Pé na areia sem exigir day use caro"],
["Antunes Beach","Praia de Antunes (AL)","Almoço (Dia 2)","Estrutura organizada, frutos do mar"],
["Mirapraia / Solar","Orla de Tamandaré","Almoço (Dia 3)","Frente-mar tranquilo, bem servido e preço justo"],
["Casa da Moranga","Tamandaré","Jantar (Dia 2 ou 4)","Morangas recheadas com camarão ou carne"],
["Apoio na Ilha / Bistrô","Sto. Aleixo / Sirinhaém","Almoço (Dia 4)","Encomendar o peixe na chegada à ilha"]].map(l=>"<tr>"+l.map(c=>`<td>${c}</td>`).join("")+"</tr>").join("");
