// ---------- modo edição: cada parte da tela vira campos ----------
// Cada campo tem data-e com o caminho do dado na viagem, ex.: "dias.0.paradas.2.titulo".

interface OpcoesCampo {
  tipo?: string;
  dica?: string;
  area?: boolean;
  larg?: boolean;
  lista?: string;
  ajuda?: string;
}

function campo(rotulo: string, caminho: string, valor: string, o: OpcoesCampo = {}): string {
  const dica = o.dica ? ` placeholder="${esc(o.dica)}"` : "";
  const entrada = o.area
    ? `<textarea data-e="${caminho}" rows="3"${dica}>${esc(valor)}</textarea>`
    : `<input data-e="${caminho}" type="${o.tipo || "text"}" value="${esc(valor)}"${dica}${o.lista ? ` list="${o.lista}"` : ""}>`;
  return `<label class="campo${o.larg ? " larg" : ""}"><span>${rotulo}</span>${entrada}${o.ajuda ? `<small>${o.ajuda}</small>` : ""}</label>`;
}

function escolha(rotulo: string, caminho: string, valor: string, opcoes: [string, string][]): string {
  return `<label class="campo"><span>${rotulo}</span><select data-e="${caminho}">${opcoes
    .map(([v, t]) => `<option value="${v}"${v === valor ? " selected" : ""}>${t}</option>`)
    .join("")}</select></label>`;
}

// Botões de subir, descer e excluir de um item de lista.
function acoes(caminho: string, i: number, total: number, nome: string): string {
  return `<div class="acoes">
    <button type="button" class="ico" data-a="up" data-e="${caminho}" aria-label="Subir ${nome}" title="Subir"${i === 0 ? " disabled" : ""}>↑</button>
    <button type="button" class="ico" data-a="down" data-e="${caminho}" aria-label="Descer ${nome}" title="Descer"${i === total - 1 ? " disabled" : ""}>↓</button>
    <button type="button" class="ico perigo" data-a="del" data-e="${caminho}" aria-label="Excluir ${nome}" title="Excluir">🗑️</button>
  </div>`;
}

const adicionar = (caminho: string, novo: string, texto: string): string =>
  `<button type="button" class="add" data-a="add" data-e="${caminho}" data-novo="${novo}">➕ ${texto}</button>`;

const TIPOS = ["Chegada", "Deslocamento", "Passeio", "Maré baixa", "Café da manhã", "Almoço", "Jantar", "Compras", "Abastecimento", "Tarde livre", "Dia livre", "Retorno"];

// ---------- sobre a viagem ----------
function editorViagem(): string {
  const v = viagem;
  return `<h2>✏️ Editando a viagem</h2>
  <p class="dicaEd">Mude o que quiser na página: cada alteração é salva sozinha neste navegador. Quando terminar, toque em <b>✓ Pronto</b>.</p>
  <h3>Sobre a viagem</h3>
  <div class="campos">
    ${campo("Nome da viagem", "titulo", v.titulo, { dica: "Ex.: Férias em Salvador" })}
    ${campo("Primeiro dia", "inicio", v.inicio, { tipo: "date", ajuda: "As datas dos outros dias seguem a partir dele." })}
    ${campo("Quem vai", "grupo", v.grupo, { dica: "Ex.: 4 adultos com carro" })}
    ${campo("Hospedagem", "base", v.base, { dica: "Ex.: Hotel Tal, Centro" })}
    ${campo("Frase da capa", "boasVindas", v.boasVindas, { dica: "Ex.: Bem-vindos à nossa viagem!", larg: true })}
  </div>
  <h3>Trocar de viagem ou compartilhar</h3>
  <div class="linha">
    <button type="button" data-a="nova">📄 Começar viagem nova</button>
    <button type="button" data-a="exemplo">🌴 Ver a viagem de exemplo</button>
    <button type="button" data-a="baixar">⬇️ Salvar em arquivo</button>
    <button type="button" data-a="abrir">⬆️ Abrir arquivo</button>
    ${podeUsarLink() ? '<button type="button" data-a="linkViagem">🔗 Copiar link da viagem</button>' : ""}
  </div>
  <p class="sub" style="margin-top:8px">O arquivo${podeUsarLink() ? " e o link levam" : " leva"} a viagem para outra pessoa ou outro aparelho. Ao trocar de viagem, aparece um botão para desfazer.</p>`;
}

// ---------- dia ----------
function editorParada(i: number, j: number): string {
  const c = `dias.${i}.paradas.${j}`;
  const p = viagem.dias[i].paradas[j];
  const rest = p.restaurantes
    .map((r, k) => {
      const cr = `${c}.restaurantes.${k}`;
      return `<div class="linhaEd">
        ${campo("Restaurante", `${cr}.nome`, r.nome, { dica: "Nome" })}
        ${campo("Onde fica", `${cr}.onde`, r.onde, { dica: "Ex.: Orla" })}
        ${campo("O que pedir", `${cr}.pedir`, r.pedir, { dica: "Ex.: Moqueca" })}
        <button type="button" class="ico perigo" data-a="del" data-e="${cr}" aria-label="Excluir restaurante" title="Excluir">🗑️</button>
      </div>`;
    })
    .join("");
  return `<div class="bloco">
    <div class="topo"><b>Parada ${j + 1}</b>${acoes(c, j, viagem.dias[i].paradas.length, "parada")}</div>
    <div class="campos">
      ${campo("Horário", `${c}.hora`, p.hora, { dica: "Ex.: 09h30" })}
      ${campo("O que fazer", `${c}.titulo`, p.titulo, { dica: "Ex.: Praia do Forte" })}
      ${campo("Tipo", `${c}.tipo`, p.tipo, { dica: "Escolha ou escreva", lista: "tipos" })}
      ${campo("Distância e tempo", `${c}.distancia`, p.distancia, { dica: "Ex.: 5 km · 10 min da base" })}
      ${campo("Detalhes", `${c}.descricao`, p.descricao, { area: true, larg: true, dica: "Dicas, horários, o que levar..." })}
      ${campo("Buscar no Google Maps", `${c}.mapa`, p.mapa, { larg: true, dica: "Ex.: Praia do Forte BA", ajuda: "Se preencher, aparece o botão 📍 Abrir no Google Maps." })}
    </div>
    <div class="rests"><b class="mini">🍽️ Restaurantes sugeridos</b>${rest}${adicionar(`${c}.restaurantes`, "restaurante", "Restaurante")}</div>
  </div>`;
}

function editorDia(i: number): string {
  const d = viagem.dias[i];
  const c = `dias.${i}`;
  const total = viagem.dias.length;
  const data = rotuloData(i);
  const trechosEd = d.trechos
    .map((t, k) => {
      const ct = `${c}.trechos.${k}`;
      return `<div class="linhaEd">
        ${campo("De", `${ct}.de`, t.de, { dica: "Ex.: Hotel" })}
        ${campo("Para", `${ct}.para`, t.para, { dica: "Ex.: Praia do Forte" })}
        ${campo("Distância e tempo", `${ct}.distancia`, t.distancia, { dica: "Ex.: 12 km · 20 min" })}
        <button type="button" class="ico perigo" data-a="del" data-e="${ct}" aria-label="Excluir trecho" title="Excluir">🗑️</button>
      </div>`;
    })
    .join("");
  return `<datalist id="tipos">${TIPOS.map((t) => `<option value="${t}">`).join("")}</datalist>
  <section class="card">${cena(i)}
    <div class="topo"><h2>Dia ${i + 1}${data ? ` · ${data}` : ""}</h2>
      <div class="acoes">
        <button type="button" data-a="up" data-e="${c}"${i === 0 ? " disabled" : ""}>◀ Antes</button>
        <button type="button" data-a="down" data-e="${c}"${i === total - 1 ? " disabled" : ""}>Depois ▶</button>
        <button type="button" class="perigo" data-a="del" data-e="${c}"${total === 1 ? ' disabled title="A viagem precisa de pelo menos um dia"' : ""}>🗑️ Excluir dia</button>
      </div>
    </div>
    <div class="campos">
      ${campo("Nome do dia", `${c}.titulo`, d.titulo, { dica: "Ex.: Passeio de barco" })}
      ${campo("Selo de destaque (opcional)", `${c}.destaque`, d.destaque, { dica: "Ex.: Passeio 1", ajuda: "Marca o dia com ⭐ nas abas." })}
      ${campo("Observação do dia", `${c}.nota`, d.nota, { dica: "Ex.: Levar casaco", larg: true })}
      ${campo("Maré baixa (opcional)", `${c}.mareBaixa`, d.mareBaixa, { tipo: "time", ajuda: "Mostra a faixa da maré seca, 2 h antes e 2 h depois." })}
    </div>
  </section>
  <h3 class="secEd">📍 Paradas do Dia ${i + 1}</h3>
  ${d.paradas.map((_, j) => editorParada(i, j)).join("") || '<p class="sub vazio">Nenhuma parada ainda. Comece pela primeira:</p>'}
  ${adicionar(`${c}.paradas`, "parada", "Adicionar parada")}
  <section class="card"><h2>🚗 Trechos de carro</h2>
    <p class="sub">Cada trecho é um deslocamento: de onde, para onde e quanto leva.</p>
    ${trechosEd}
    ${adicionar(`${c}.trechos`, "trecho", "Adicionar trecho")}
    <div class="campos">${campo("Total do dia", `${c}.total`, d.total, { dica: "Ex.: ~104 km" })}</div>
  </section>`;
}

// ---------- mapa esquemático ----------
function editorMapa(): string {
  const refs = viagem.referencias
    .map((r, k) => {
      const c = `referencias.${k}`;
      return `<div class="bloco">
        <div class="topo"><b>Lugar ${k + 1}</b>${acoes(c, k, viagem.referencias.length, "lugar")}</div>
        <div class="campos">
          ${campo("Nome", `${c}.titulo`, r.titulo, { dica: "Ex.: Maragogi" })}
          ${escolha("Aparência", `${c}.estilo`, r.estilo, [["", "Normal"], ["base", "Hospedagem (destaque)"], ["faixa", "Faixa larga (estrada ou legenda)"]])}
          ${campo("Detalhes", `${c}.texto`, r.texto, { area: true, larg: true, dica: "Ex.: 52 km · 1h10" })}
        </div>
      </div>`;
    })
    .join("");
  return `<h2>🗺️ Mapa esquemático</h2>
  <p class="sub">Um resumo de onde ficam os lugares. Se não precisar, deixe em branco que ele some.</p>
  <div class="campos">${campo("Texto de orientação", "mapaNota", viagem.mapaNota, { area: true, larg: true, dica: "Ex.: A estrada principal corre paralela à costa." })}</div>
  ${refs}
  ${adicionar("referencias", "referencia", "Adicionar lugar")}`;
}
