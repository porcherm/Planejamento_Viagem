"use strict";
// Planner de viagem: formato dos dados que a pessoa edita na tela.
// Código-fonte em TypeScript. Gera o frontend/js/app.js com: npm run build
// ---------- regras dos dados da viagem ----------
const comoTexto = (v) => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
const comoLista = (v) => (Array.isArray(v) ? v : []);
const comoObjeto = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
function novoId() {
    return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
// Aceita qualquer dado (arquivo, link, navegador) e devolve uma viagem válida.
function normalizar(v) {
    const o = comoObjeto(v);
    const usados = new Set();
    const id = (x) => {
        let s = comoTexto(x).replace(/[^\w-]/g, "");
        while (!s || usados.has(s))
            s = novoId();
        usados.add(s);
        return s;
    };
    const inicio = comoTexto(o.inicio);
    const dias = comoLista(o.dias).map((d) => {
        const x = comoObjeto(d);
        const mare = comoTexto(x.mareBaixa);
        return {
            titulo: comoTexto(x.titulo),
            destaque: comoTexto(x.destaque),
            nota: comoTexto(x.nota),
            mareBaixa: /^\d{2}:\d{2}$/.test(mare) ? mare : "",
            total: comoTexto(x.total),
            paradas: comoLista(x.paradas).map((p) => {
                const y = comoObjeto(p);
                return {
                    id: id(y.id),
                    hora: comoTexto(y.hora),
                    titulo: comoTexto(y.titulo),
                    tipo: comoTexto(y.tipo),
                    distancia: comoTexto(y.distancia),
                    descricao: comoTexto(y.descricao),
                    mapa: comoTexto(y.mapa),
                    restaurantes: comoLista(y.restaurantes).map((r) => {
                        const z = comoObjeto(r);
                        return { nome: comoTexto(z.nome), onde: comoTexto(z.onde), pedir: comoTexto(z.pedir) };
                    }),
                };
            }),
            trechos: comoLista(x.trechos).map((t) => {
                const z = comoObjeto(t);
                return { de: comoTexto(z.de), para: comoTexto(z.para), distancia: comoTexto(z.distancia) };
            }),
        };
    });
    if (!dias.length)
        dias.push(NOVOS.dia());
    return {
        versao: 1,
        titulo: comoTexto(o.titulo),
        boasVindas: comoTexto(o.boasVindas),
        inicio: /^\d{4}-\d{2}-\d{2}$/.test(inicio) ? inicio : "",
        grupo: comoTexto(o.grupo),
        base: comoTexto(o.base),
        dias,
        mala: [...new Set(comoLista(o.mala).map(comoTexto).map((s) => s.trim()).filter(Boolean))],
        mapaNota: comoTexto(o.mapaNota),
        referencias: comoLista(o.referencias).map((r) => {
            const z = comoObjeto(r);
            const e = comoTexto(z.estilo);
            return {
                titulo: comoTexto(z.titulo),
                texto: comoTexto(z.texto),
                estilo: (e === "base" || e === "faixa" ? e : ""),
            };
        }),
    };
}
// Um arquivo ou link só é aceito como viagem se tiver a lista de dias.
const pareceViagem = (v) => Array.isArray(comoObjeto(v).dias);
// Modelos usados pelos botões "Adicionar".
const NOVOS = {
    dia: () => ({ titulo: "", destaque: "", nota: "", mareBaixa: "", total: "", paradas: [], trechos: [] }),
    parada: () => ({ id: novoId(), hora: "", titulo: "", tipo: "", distancia: "", descricao: "", mapa: "", restaurantes: [] }),
    restaurante: () => ({ nome: "", onde: "", pedir: "" }),
    trecho: () => ({ de: "", para: "", distancia: "" }),
    referencia: () => ({ titulo: "", texto: "", estilo: "" }),
};
function viagemNova() {
    return normalizar({
        titulo: "",
        boasVindas: "Bem-vindos à nossa viagem!",
        dias: [NOVOS.dia()],
        mala: ["Documentos", "Carregador de celular", "Remédios"],
    });
}
// ---------- datas ----------
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function dataDoDia(v, i) {
    if (!v.inicio)
        return null;
    const [a, m, d] = v.inicio.split("-").map(Number);
    return new Date(a, m - 1, d + i);
}
const doisDigitos = (n) => String(n).padStart(2, "0");
const ddmm = (dt) => `${doisDigitos(dt.getDate())}/${doisDigitos(dt.getMonth() + 1)}`;
function semana(dt) {
    const s = dt.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
    return s.charAt(0).toUpperCase() + s.slice(1);
}
const porExtenso = (dt, ano = false) => `${dt.getDate()} de ${MESES[dt.getMonth()]}${ano ? " de " + dt.getFullYear() : ""}`;
// "23 a 27 de outubro", "30 de outubro a 2 de novembro"...
function periodo(v) {
    const a = dataDoDia(v, 0);
    const b = dataDoDia(v, v.dias.length - 1);
    if (!a || !b)
        return "";
    if (v.dias.length === 1)
        return porExtenso(a);
    const outroAno = a.getFullYear() !== b.getFullYear();
    if (!outroAno && a.getMonth() === b.getMonth())
        return `${a.getDate()} a ${porExtenso(b)}`;
    return `${porExtenso(a, outroAno)} a ${porExtenso(b, outroAno)}`;
}
// ---------- horários ----------
const formatarHora = (h) => h.replace(":", "h");
function somarHora(h, minutos) {
    const [a, b] = h.split(":").map(Number);
    const t = (((a * 60 + b + minutos) % 1440) + 1440) % 1440;
    return `${doisDigitos(Math.floor(t / 60))}h${doisDigitos(t % 60)}`;
}
// Viagem de exemplo: aparece na primeira visita e no botão "Ver a viagem de exemplo".
// Está no mesmo formato do arquivo que o botão "Salvar em arquivo" baixa.
const EXEMPLO_DADOS = {
    "versao": 1,
    "titulo": "Carneiros, Maragogi e Santo Aleixo",
    "boasVindas": "Oi! Seja bem-vindo à nossa viagem, família 🌴",
    "inicio": "2027-10-23",
    "grupo": "4 adultos com carro",
    "base": "Prime Beach Carneiros, Tamandaré/PE",
    "dias": [
        {
            "titulo": "Chegada + Prime Beach Carneiros",
            "destaque": "",
            "nota": "Chegada à tarde, com a maré subindo",
            "mareBaixa": "",
            "total": "~109 km",
            "paradas": [
                {
                    "id": "a1",
                    "hora": "11h45",
                    "titulo": "Desembarque e retirada do carro",
                    "tipo": "Chegada",
                    "distancia": "Aeroporto do Recife · ~95 km até a base",
                    "descricao": "Pouso às 11h45. Contando desembarque, malas e locadora, a saída da região do aeroporto é por volta das 12h45–13h00.",
                    "mapa": "Aeroporto do Recife",
                    "restaurantes": []
                },
                {
                    "id": "a2",
                    "hora": "13h00 (no caminho) ou 14h30 (na chegada)",
                    "titulo": "Almoço rápido",
                    "tipo": "Deslocamento",
                    "distancia": "~95 km · ~1h30 a 1h45 desde o aeroporto",
                    "descricao": "A maré seca da manhã já foi por causa do voo: o foco do dia é estrada e instalação sem pressa.",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "Mustako Restaurante",
                            "onde": "Pé na areia, próximo à Capela de São Benedito",
                            "pedir": "Peixada pernambucana ao leite de coco ou camarão no abacaxi"
                        },
                        {
                            "nome": "Jobar Restaurante",
                            "onde": "Na Pousada Bangalôs do Gameleiro",
                            "pedir": "Peixada pernambucana ao leite de coco ou camarão no abacaxi"
                        }
                    ]
                },
                {
                    "id": "a3",
                    "hora": "15h30",
                    "titulo": "Check-in e praia em frente à base",
                    "tipo": "Chegada",
                    "distancia": "Na base",
                    "descricao": "Acomodação no Prime Beach Carneiros e caminhada leve pela faixa de areia em frente ao condomínio no fim da tarde.",
                    "mapa": "Prime Beach Carneiros Tamandaré",
                    "restaurantes": []
                },
                {
                    "id": "a4",
                    "hora": "17h30",
                    "titulo": "Mercado no centro de Tamandaré",
                    "tipo": "Abastecimento",
                    "distancia": "7 km · 12 min da base",
                    "descricao": "Água, frutas, café da manhã e lanches para os passeios de barco, evitando preços turísticos.",
                    "mapa": "Supermercado centro Tamandaré PE",
                    "restaurantes": []
                },
                {
                    "id": "a5",
                    "hora": "19h30",
                    "titulo": "Jantar prático em Tamandaré",
                    "tipo": "Jantar",
                    "distancia": "Centro de Tamandaré · volta: 7 km · 12 min",
                    "descricao": "",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "Tapera do Sabor",
                            "onde": "Centro, excelente custo-benefício",
                            "pedir": "Casquinha de siri de entrada e camarão crocante"
                        },
                        {
                            "nome": "Villa Pizza",
                            "onde": "Tamandaré",
                            "pedir": "Pizza de carne de sol com queijo coalho"
                        }
                    ]
                }
            ],
            "trechos": [
                {
                    "de": "Aeroporto do Recife",
                    "para": "Prime Beach Carneiros",
                    "distancia": "~95 km · 1h35"
                },
                {
                    "de": "Prime Beach Carneiros",
                    "para": "Centro de Tamandaré (mercado/jantar)",
                    "distancia": "7 km · 12 min"
                },
                {
                    "de": "Centro de Tamandaré",
                    "para": "Prime Beach Carneiros",
                    "distancia": "7 km · 12 min"
                }
            ]
        },
        {
            "titulo": "Piscinas Naturais de Maragogi + Antunes",
            "destaque": "Passeio 1",
            "nota": "Maré baixa 11h10 (0,12 m) · seca 09h10–13h10",
            "mareBaixa": "11:10",
            "total": "~104,3 km (118,3 km com jantar)",
            "paradas": [
                {
                    "id": "b1",
                    "hora": "07h30",
                    "titulo": "Saída pontual para Maragogi",
                    "tipo": "Deslocamento",
                    "distancia": "52,2 km · ~1h10 ao sul (PE-060 / AL-101)",
                    "descricao": "Horário obrigatório: o passeio é negociado na hora (sem reserva) em pleno domingo. Chegando às 08h40 no centro de Maragogi ou Barra Grande, dá tempo de estacionar (R$ 20–30), pechinchar no Pix/dinheiro para 4 adultos e pegar a primeira saída antes das excursões lotarem os barcos.",
                    "mapa": "Centro de Maragogi AL",
                    "restaurantes": []
                },
                {
                    "id": "b2",
                    "hora": "09h10 às 12h30",
                    "titulo": "Catamarã ou lancha nas Piscinas Naturais",
                    "tipo": "Maré baixa",
                    "distancia": "Embarque em Maragogi · 52,2 km da base",
                    "descricao": "Aproveita o auge da maré seca das 11h10 nos recifes (Galés ou Taocas): água cristalina e visibilidade máxima dos peixes.",
                    "mapa": "Piscinas naturais de Maragogi",
                    "restaurantes": []
                },
                {
                    "id": "b3",
                    "hora": "12h30",
                    "titulo": "Praia de Antunes",
                    "tipo": "Parada na volta",
                    "distancia": "7 km · 10 min de Maragogi",
                    "descricao": "Na AL-101 sentido Carneiros, entre à direita no acesso da Praia de Antunes para curtir o mar azul-turquesa raso sem pagar outro barco.",
                    "mapa": "Praia de Antunes Maragogi",
                    "restaurantes": []
                },
                {
                    "id": "b4",
                    "hora": "13h00",
                    "titulo": "Almoço pé na areia em Antunes",
                    "tipo": "Almoço",
                    "distancia": "Praia de Antunes",
                    "descricao": "",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "Antunes Beach",
                            "onde": "Estacionamento próprio na faixa de R$ 30",
                            "pedir": "Peixe inteiro frito com baião de dois e vinagrete"
                        },
                        {
                            "nome": "Restaurante Rangai",
                            "onde": "Antunes",
                            "pedir": "Moqueca de frutos do mar"
                        }
                    ]
                },
                {
                    "id": "b5",
                    "hora": "16h00",
                    "titulo": "Retorno para Carneiros",
                    "tipo": "Deslocamento",
                    "distancia": "45,1 km · ~58 min",
                    "descricao": "Chegada por volta das 17h00 para banho e descanso.",
                    "mapa": "",
                    "restaurantes": []
                },
                {
                    "id": "b6",
                    "hora": "19h30",
                    "titulo": "Jantar leve em Tamandaré",
                    "tipo": "Jantar",
                    "distancia": "Opcional: ida e volta 14 km · 24 min",
                    "descricao": "",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "Casa da Moranga",
                            "onde": "Tamandaré",
                            "pedir": "Moranga recheada com camarão ao catupiry"
                        },
                        {
                            "nome": "Degutti Tamandaré",
                            "onde": "Tamandaré",
                            "pedir": "Crepe de carne de sol ou tapioca recheada"
                        }
                    ]
                }
            ],
            "trechos": [
                {
                    "de": "Prime Beach Carneiros",
                    "para": "Centro de Maragogi (embarque)",
                    "distancia": "52,2 km · 1h10"
                },
                {
                    "de": "Centro de Maragogi",
                    "para": "Praia de Antunes (almoço)",
                    "distancia": "7 km · 10 min"
                },
                {
                    "de": "Praia de Antunes",
                    "para": "Prime Beach Carneiros",
                    "distancia": "45,1 km · 58 min"
                },
                {
                    "de": "Prime Beach ↔ (opcional jantar)",
                    "para": "Centro de Tamandaré",
                    "distancia": "14 km · 24 min"
                }
            ]
        },
        {
            "titulo": "Praias das Campas e de Tamandaré",
            "destaque": "",
            "nota": "Maré baixa 11h51 (0,19 m) · seca 09h51–13h51",
            "mareBaixa": "11:51",
            "total": "~15 km (29 km com jantar)",
            "paradas": [
                {
                    "id": "c1",
                    "hora": "09h30",
                    "titulo": "Praia das Campas",
                    "tipo": "Maré baixa",
                    "distancia": "5 km · 10 min da base",
                    "descricao": "Saída sem pressa. O recuo da maré rumo às 11h51 forma piscinas naturais rasas junto aos arrecifes, acessíveis a pé pela areia.",
                    "mapa": "Praia das Campas Tamandaré",
                    "restaurantes": []
                },
                {
                    "id": "c2",
                    "hora": "12h30",
                    "titulo": "Almoço na orla de Tamandaré",
                    "tipo": "Almoço",
                    "distancia": "3 km · 5 min das Campas",
                    "descricao": "",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "Mirapraia",
                            "onde": "Orla de Tamandaré",
                            "pedir": "Arroz de camarão cremoso"
                        },
                        {
                            "nome": "Solar dos Camarões",
                            "onde": "Orla de Tamandaré",
                            "pedir": "Filé de pescada amarela grelhada com alcaparras"
                        }
                    ]
                },
                {
                    "id": "c3",
                    "hora": "15h00",
                    "titulo": "Praia Central de Tamandaré e retorno",
                    "tipo": "Tarde livre",
                    "distancia": "Volta à base: 7 km · 12 min",
                    "descricao": "Caminhada pela Praia Central e depois descanso na piscina ou na praia em frente ao Prime Beach.",
                    "mapa": "Praia Central de Tamandaré",
                    "restaurantes": []
                },
                {
                    "id": "c4",
                    "hora": "19h30",
                    "titulo": "Jantar descontraído",
                    "tipo": "Jantar",
                    "distancia": "Opcional: ida e volta 14 km · 24 min",
                    "descricao": "",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "Submarino Amarelo",
                            "onde": "Tamandaré",
                            "pedir": "Hambúrguer artesanal ou isca de peixe com fritas"
                        },
                        {
                            "nome": "Capim Bambu",
                            "onde": "Tamandaré",
                            "pedir": "Moqueca mista"
                        }
                    ]
                }
            ],
            "trechos": [
                {
                    "de": "Prime Beach Carneiros",
                    "para": "Praia das Campas",
                    "distancia": "5 km · 10 min"
                },
                {
                    "de": "Praia das Campas",
                    "para": "Orla de Tamandaré (almoço)",
                    "distancia": "3 km · 5 min"
                },
                {
                    "de": "Orla de Tamandaré",
                    "para": "Prime Beach Carneiros",
                    "distancia": "7 km · 12 min"
                },
                {
                    "de": "Prime Beach ↔ (opcional jantar)",
                    "para": "Centro de Tamandaré",
                    "distancia": "14 km · 24 min"
                }
            ]
        },
        {
            "titulo": "Ilha de Santo Aleixo (via Barra de Sirinhaém)",
            "destaque": "Passeio 2",
            "nota": "Maré baixa 12h29 (0,30 m) · boa 10h29–14h29",
            "mareBaixa": "12:29",
            "total": "~74,6 km (88,6 km com jantar)",
            "paradas": [
                {
                    "id": "d1",
                    "hora": "08h30",
                    "titulo": "Saída sentido norte (Rio Formoso / Sirinhaém)",
                    "tipo": "Deslocamento",
                    "distancia": "37,3 km · ~1h14",
                    "descricao": "A estrada tem trechos mais lentos. Saindo às 08h30, chega às 09h45 no píer de Barra de Sirinhaém para estacionar e fechar a lancha.",
                    "mapa": "Píer Barra de Sirinhaém",
                    "restaurantes": []
                },
                {
                    "id": "d2",
                    "hora": "10h00",
                    "titulo": "Lancha, mirante e Praia da Ferradura",
                    "tipo": "Maré baixa",
                    "distancia": "Travessia de 10 a 15 min",
                    "descricao": "Chegada à ilha, caminhada leve até o mirante e descida para a Praia da Ferradura, piscina natural fechada no pico da maré baixa das 12h29.",
                    "mapa": "Ilha de Santo Aleixo Sirinhaém",
                    "restaurantes": []
                },
                {
                    "id": "d3",
                    "hora": "12h30 (na ilha) ou 15h00 (na volta)",
                    "titulo": "Almoço: encomendar na chegada!",
                    "tipo": "Almoço",
                    "distancia": "Ilha ou Barra de Sirinhaém",
                    "descricao": "Assim que pisar na areia, às 10h15, já deixe o pedido feito no apoio local.",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "JP Restaurante e Petiscaria",
                            "onde": "Apoio na ilha · 12h30",
                            "pedir": "Peixe na brasa com macaxeira frita e arroz"
                        },
                        {
                            "nome": "Bistrô da Barra",
                            "onde": "Barra de Sirinhaém · 15h00",
                            "pedir": "Caldeirada de frutos do mar"
                        }
                    ]
                },
                {
                    "id": "d4",
                    "hora": "15h00",
                    "titulo": "Retorno de lancha e estrada",
                    "tipo": "Deslocamento",
                    "distancia": "37,3 km · ~1h14",
                    "descricao": "Chegada em Carneiros por volta das 16h30.",
                    "mapa": "",
                    "restaurantes": []
                },
                {
                    "id": "d5",
                    "hora": "19h30",
                    "titulo": "Jantar em Tamandaré",
                    "tipo": "Jantar",
                    "distancia": "Opcional: ida e volta 14 km · 24 min",
                    "descricao": "",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "The House Gastrobar",
                            "onde": "Tamandaré",
                            "pedir": "Combinado de sushi ou filé ao molho madeira"
                        },
                        {
                            "nome": "João Pizzas",
                            "onde": "Salão ou delivery no condomínio",
                            "pedir": "Pizza portuguesa ou quatro queijos"
                        }
                    ]
                }
            ],
            "trechos": [
                {
                    "de": "Prime Beach Carneiros",
                    "para": "Barra de Sirinhaém (lancha)",
                    "distancia": "37,3 km · 1h14"
                },
                {
                    "de": "Barra de Sirinhaém",
                    "para": "Prime Beach Carneiros",
                    "distancia": "37,3 km · 1h14"
                },
                {
                    "de": "Prime Beach ↔ (opcional jantar)",
                    "para": "Centro de Tamandaré",
                    "distancia": "14 km · 24 min"
                }
            ]
        },
        {
            "titulo": "Boca da Barra / Guadalupe e retorno",
            "destaque": "",
            "nota": "Pico seco de madrugada · dia sem horário rígido",
            "mareBaixa": "",
            "total": "~119 km",
            "paradas": [
                {
                    "id": "e1",
                    "hora": "09h00",
                    "titulo": "Manhã livre: Boca da Barra ou Guadalupe",
                    "tipo": "Dia livre",
                    "distancia": "5 a 12 km · 10 a 20 min",
                    "descricao": "Caminhe até o encontro do Rio Formoso com o mar (Boca da Barra) ou dirija 15 min até a tranquila Praia de Guadalupe.",
                    "mapa": "Praia de Guadalupe Sirinhaém",
                    "restaurantes": []
                },
                {
                    "id": "e2",
                    "hora": "12h00",
                    "titulo": "Almoço de despedida",
                    "tipo": "Almoço",
                    "distancia": "Antes da viagem de volta",
                    "descricao": "",
                    "mapa": "",
                    "restaurantes": [
                        {
                            "nome": "Divisa dos Carneiros",
                            "onde": "Carneiros",
                            "pedir": "Arrumadinho de charque ou peixe frito em postas"
                        },
                        {
                            "nome": "Restaurante Guadalupe",
                            "onde": "Guadalupe",
                            "pedir": "Galinha cabidela ou ensopado de camarão"
                        }
                    ]
                },
                {
                    "id": "e3",
                    "hora": "14h00",
                    "titulo": "Saída para o aeroporto",
                    "tipo": "Retorno",
                    "distancia": "~95 km · 1h35",
                    "descricao": "Margem segura para estrada sem imprevistos.",
                    "mapa": "Aeroporto do Recife",
                    "restaurantes": []
                }
            ],
            "trechos": [
                {
                    "de": "Prime Beach Carneiros",
                    "para": "Praia de Guadalupe (ou Boca da Barra)",
                    "distancia": "12 km · 20 min"
                },
                {
                    "de": "Praia de Guadalupe",
                    "para": "Prime Beach Carneiros",
                    "distancia": "12 km · 20 min"
                },
                {
                    "de": "Prime Beach Carneiros",
                    "para": "Aeroporto do Recife",
                    "distancia": "~95 km · 1h35"
                }
            ]
        }
    ],
    "mala": [
        "Protetor solar",
        "Chapéu ou boné",
        "Óculos de sol",
        "Toalha",
        "Roupa de banho",
        "Chinelo",
        "Água e lanches",
        "Dinheiro e Pix",
        "Capinha à prova d'água",
        "Máscara de mergulho"
    ],
    "mapaNota": "A PE-060 / AL-101 corre paralela à costa e cada praia tem entrada lateral. Setor Sul no Dia 2, Setor Norte no Dia 4, sem cruzar a base no mesmo dia.",
    "referencias": [
        {
            "titulo": "Maragogi",
            "texto": "52,2 km · 1h10\nCatamarã",
            "estilo": ""
        },
        {
            "titulo": "",
            "texto": "Base\nPrime Carneiros",
            "estilo": "base"
        },
        {
            "titulo": "Barra de Sirinhaém",
            "texto": "37,3 km · 1h14\nLancha p/ Sto. Aleixo",
            "estilo": ""
        },
        {
            "titulo": "",
            "texto": "← SUL (Dia 2) · PE-060 ↔ AL-101 · NORTE (Dia 4) →",
            "estilo": "faixa"
        },
        {
            "titulo": "Antunes / B. Grande",
            "texto": "45,1 km · 58 min\nVolta do Dia 2",
            "estilo": ""
        },
        {
            "titulo": "Tamandaré / Campas",
            "texto": "5–8 km\nDias 1, 3 e 5",
            "estilo": ""
        },
        {
            "titulo": "Guadalupe",
            "texto": "~12 km · 20 min\nOpcional Dia 5",
            "estilo": ""
        }
    ]
};
function exemplo() {
    return normalizar(EXEMPLO_DADOS);
}
const $ = (s) => document.querySelector(s);
// Todo texto digitado pela pessoa passa por aqui antes de ir para o HTML.
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);
// Texto com várias linhas: escapa e troca as quebras por <br>.
const quebra = (s) => esc(s).replace(/\n/g, "<br>");
// ---------- reduz a foto antes de enviar ----------
// Cada documento do Firestore aceita até 1 MiB: a foto grande fica abaixo disso.
const LIMITE_FOTO = 950000; // caracteres do texto base64
const TENTATIVAS = [[1600, 0.82], [1600, 0.7], [1280, 0.7], [1024, 0.65], [800, 0.6]];
class FotoInvalida extends Error {
}
async function abrirImagem(arquivo) {
    try {
        const bmp = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
        return { fonte: bmp, largura: bmp.width, altura: bmp.height, liberar: () => bmp.close() };
    }
    catch (e) {
        const url = URL.createObjectURL(arquivo);
        const img = new Image();
        img.src = url;
        try {
            await img.decode();
        }
        catch (_) {
            URL.revokeObjectURL(url);
            throw new FotoInvalida(arquivo.name);
        }
        return { fonte: img, largura: img.naturalWidth, altura: img.naturalHeight, liberar: () => URL.revokeObjectURL(url) };
    }
}
function desenhar(fonte, largura, altura, lado, qualidade) {
    const k = Math.min(1, lado / Math.max(largura, altura));
    const w = Math.max(1, Math.round(largura * k));
    const h = Math.max(1, Math.round(altura * k));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff"; // fundo branco para PNG transparente
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(fonte, 0, 0, w, h);
    return c.toDataURL("image/jpeg", qualidade);
}
async function prepararFoto(arquivo) {
    if (!arquivo.type.startsWith("image/"))
        throw new FotoInvalida(arquivo.name);
    const img = await abrirImagem(arquivo);
    try {
        if (!img.largura || !img.altura)
            throw new FotoInvalida(arquivo.name);
        let dados = "";
        for (const [lado, q] of TENTATIVAS) {
            dados = desenhar(img.fonte, img.largura, img.altura, lado, q);
            if (dados.length <= LIMITE_FOTO)
                break;
        }
        if (dados.length > LIMITE_FOTO)
            throw new FotoInvalida(arquivo.name);
        const k = Math.min(1, 1600 / Math.max(img.largura, img.altura));
        return {
            dados,
            mini: desenhar(img.fonte, img.largura, img.altura, 480, 0.72),
            largura: Math.round(img.largura * k),
            altura: Math.round(img.altura * k),
        };
    }
    finally {
        img.liberar();
    }
}
// ---------- o que fica salvo no navegador ----------
const CHAVE_VIAGEM = "planner-viagem-v1";
const CHAVE_FEITOS = "roteiro-carneiros-v1"; // nome antigo mantido para não perder as marcações
const CHAVE_MALA = "roteiro-carneiros-mala";
function ler(chave) {
    try {
        const s = localStorage.getItem(chave);
        return s ? JSON.parse(s) : null;
    }
    catch (e) {
        return null;
    }
}
function gravar(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
    }
    catch (e) { }
}
// Sem viagem salva, abre o exemplo.
let viagem = (() => {
    const salva = ler(CHAVE_VIAGEM);
    return pareceViagem(salva) ? normalizar(salva) : exemplo();
})();
let feitos = new Set(comoLista(ler(CHAVE_FEITOS)).map(comoTexto));
let naMala = new Set(comoLista(ler(CHAVE_MALA)).map(comoTexto));
const salvarViagem = () => gravar(CHAVE_VIAGEM, viagem);
const salvarFeitos = () => gravar(CHAVE_FEITOS, [...feitos]);
const salvarMala = () => gravar(CHAVE_MALA, [...naMala]);
const idsDaViagem = () => viagem.dias.flatMap((d) => d.paradas.map((p) => p.id));
const somenteDaViagem = (ids) => {
    const validos = new Set(idsDaViagem());
    return new Set(ids.filter((i) => validos.has(i)));
};
// ---------- levar a viagem para outra pessoa ou outro aparelho ----------
function paraBase64(bytes) {
    let s = "";
    bytes.forEach((c) => (s += String.fromCharCode(c)));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
const deBase64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
async function passarPor(bytes, fluxo) {
    const entrada = new Blob([bytes]).stream().pipeThrough(fluxo);
    return new Uint8Array(await new Response(entrada).arrayBuffer());
}
// O link leva a viagem inteira compactada depois de "#v=".
// "1" na frente indica dados compactados; "0", texto puro (navegadores antigos).
async function codificarViagem(v) {
    const bytes = new TextEncoder().encode(JSON.stringify(v));
    if (typeof CompressionStream === "undefined")
        return "0" + paraBase64(bytes);
    return "1" + paraBase64(await passarPor(bytes, new CompressionStream("deflate-raw")));
}
async function decodificarViagem(s) {
    try {
        const bytes = deBase64(s.slice(1));
        const puro = s[0] === "1" ? await passarPor(bytes, new DecompressionStream("deflate-raw")) : bytes;
        const dados = JSON.parse(new TextDecoder().decode(puro));
        return pareceViagem(dados) ? normalizar(dados) : null;
    }
    catch (e) {
        return null;
    }
}
function nomeDoArquivo(v) {
    const base = (v.titulo || "viagem")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    return (base || "viagem") + ".json";
}
function baixarArquivo(v) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(v, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = nomeDoArquivo(v);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function lerArquivo(arquivo) {
    try {
        const dados = JSON.parse(await arquivo.text());
        return pareceViagem(dados) ? normalizar(dados) : null;
    }
    catch (e) {
        return null;
    }
}
// O link só funciona com a página aberta por um endereço da internet.
const podeUsarLink = () => window.top === window.self && location.protocol.startsWith("http");
// ---------- Álbum na Firebase: login com Google e fotos no Firestore ----------
// Estas chaves são públicas por natureza (vão para o navegador de quem abre o site).
// Quem protege os dados são as regras em backend/firestore.rules.
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBq22QVhy_VTZ75BIYvFs3KTZTGhfceS_E",
    authDomain: "planejamento-viagem-app.firebaseapp.com",
    projectId: "planejamento-viagem-app",
    storageBucket: "planejamento-viagem-app.firebasestorage.app",
    messagingSenderId: "1042727168247",
    appId: "1:1042727168247:web:5b4691ab09f6cecbb40bf2",
};
const SDK_FIREBASE = "https://www.gstatic.com/firebasejs/13.5.1/";
// O SDK só é baixado quando a página Álbum é aberta.
const importarModulo = (u) => {
    const carregar = window.importarSdk;
    if (typeof carregar !== "function")
        return Promise.reject(new TypeError("Não consegui carregar a Firebase (módulo ausente)."));
    return carregar(u);
};
let conexao = null;
function conectar() {
    if (conexao)
        return conexao;
    const p = (async () => {
        const [fapp, fa, fs] = await Promise.all(["firebase-app", "firebase-auth", "firebase-firestore"].map((m) => importarModulo(SDK_FIREBASE + m + ".js")));
        const app = fapp.initializeApp(FIREBASE_CONFIG);
        return { auth: fa.getAuth(app), db: fs.getFirestore(app), fa, fs };
    })();
    conexao = p;
    p.catch(() => (conexao = null));
    return p;
}
// ---------- conta ----------
async function observarUsuario(aoMudar) {
    const n = await conectar();
    n.fa.onAuthStateChanged(n.auth, (u) => aoMudar(u ? { nome: u.displayName || "", email: (u.email || "").toLowerCase(), foto: u.photoURL || "" } : null));
}
async function entrarComGoogle() {
    const n = await conectar();
    const provedor = new n.fa.GoogleAuthProvider();
    provedor.setCustomParameters({ prompt: "select_account" });
    try {
        await n.fa.signInWithPopup(n.auth, provedor);
    }
    catch (e) {
        // Sem janela (bloqueador de pop-up, alguns celulares): vai pela página inteira.
        if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
            await n.fa.signInWithRedirect(n.auth, provedor);
        }
        else
            throw e;
    }
}
async function sairDaConta() {
    const n = await conectar();
    await n.fa.signOut(n.auth);
}
// Identificador da conta que está usando o álbum: cada pessoa só enxerga o que criou.
async function emailAtual() {
    const n = await conectar();
    return ((n.auth.currentUser && n.auth.currentUser.email) || "").toLowerCase();
}
async function contaAtual() {
    const n = await conectar();
    return (n.auth.currentUser && n.auth.currentUser.uid) || "";
}
// ---------- álbuns ----------
const IMAGEM_VALIDA = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const imagemOk = (s) => typeof s === "string" && IMAGEM_VALIDA.test(s);
// Junta os álbuns que criei com os que foram compartilhados comigo (duas consultas).
async function observarAlbuns(aoMudar, aoFalhar) {
    const n = await conectar();
    const uid = await contaAtual();
    const email = await emailAtual();
    const colecao = n.fs.collection(n.db, "albuns");
    const partes = [new Map(), new Map()];
    const emitir = () => {
        const todos = new Map([...partes[0], ...partes[1]]);
        // Mais novos primeiro; um álbum recém-criado ainda sem data do servidor vem no topo.
        const quando = (x) => (x.criadoEm && x.criadoEm.toMillis ? x.criadoEm.toMillis() : Infinity);
        const itens = [...todos].sort((a, b) => quando(b[1]) - quando(a[1]));
        aoMudar(itens.map(([id, x]) => ({
            id,
            nome: comoTexto(x.nome) || "Sem nome",
            capa: imagemOk(x.capa) ? x.capa : "",
            total: Number(x.total) || 0,
            dono: x.criadoPor === uid,
            donoNome: comoTexto(x.donoNome),
            membros: Array.isArray(x.membros) ? x.membros.filter((m) => typeof m === "string") : [],
        })));
    };
    const ouvir = (q, i) => n.fs.onSnapshot(q, (snap) => {
        partes[i] = new Map(snap.docs.map((d) => [d.id, d.data()]));
        emitir();
    }, aoFalhar);
    const parar = [
        ouvir(n.fs.query(colecao, n.fs.where("criadoPor", "==", uid)), 0),
        ouvir(n.fs.query(colecao, n.fs.where("membros", "array-contains", email)), 1),
    ];
    return () => parar.forEach((p) => p());
}
async function criarAlbum(nome) {
    const n = await conectar();
    const ref = await n.fs.addDoc(n.fs.collection(n.db, "albuns"), {
        nome,
        capa: "",
        total: 0,
        criadoEm: n.fs.serverTimestamp(),
        criadoPor: await contaAtual(),
        donoNome: (n.auth.currentUser && (n.auth.currentUser.displayName || n.auth.currentUser.email)) || "",
        membros: [],
    });
    return ref.id;
}
async function renomearAlbum(id, nome) {
    const n = await conectar();
    await n.fs.updateDoc(n.fs.doc(n.db, "albuns", id), { nome });
}
// Só o dono muda a lista de e-mails que enxergam o álbum.
async function compartilharAlbum(id, membros) {
    const n = await conectar();
    await n.fs.updateDoc(n.fs.doc(n.db, "albuns", id), { membros });
}
// Apaga as fotos (miniaturas e originais) e depois o álbum.
async function apagarAlbum(id) {
    const n = await conectar();
    const refs = [];
    for (const sub of ["fotos", "originais"]) {
        const snap = await n.fs.getDocs(n.fs.collection(n.db, "albuns", id, sub));
        snap.docs.forEach((d) => refs.push(d.ref));
    }
    for (let i = 0; i < refs.length; i += 400) {
        const lote = n.fs.writeBatch(n.db);
        refs.slice(i, i + 400).forEach((r) => lote.delete(r));
        await lote.commit();
    }
    await n.fs.deleteDoc(n.fs.doc(n.db, "albuns", id));
}
// ---------- fotos ----------
async function observarFotos(album, aoMudar, aoFalhar) {
    const n = await conectar();
    const q = n.fs.query(n.fs.collection(n.db, "albuns", album, "fotos"), n.fs.orderBy("criadoEm", "asc"));
    return n.fs.onSnapshot(q, (snap) => aoMudar(snap.docs
        .map((d) => ({ id: d.id, mini: d.data().mini }))
        .filter((f) => imagemOk(f.mini))), aoFalhar);
}
// Miniatura e original ficam em documentos separados: a grade só baixa as miniaturas.
async function adicionarFoto(album, foto, virarCapa) {
    const n = await conectar();
    const ref = n.fs.doc(n.fs.collection(n.db, "albuns", album, "fotos"));
    const lote = n.fs.writeBatch(n.db);
    lote.set(ref, {
        mini: foto.mini,
        largura: foto.largura,
        altura: foto.altura,
        criadoEm: n.fs.serverTimestamp(),
        autor: await contaAtual(),
    });
    lote.set(n.fs.doc(n.db, "albuns", album, "originais", ref.id), { dados: foto.dados });
    lote.update(n.fs.doc(n.db, "albuns", album), { total: n.fs.increment(1), ...(virarCapa ? { capa: foto.mini } : {}) });
    await lote.commit();
}
async function pegarOriginal(album, foto) {
    const n = await conectar();
    const d = await n.fs.getDoc(n.fs.doc(n.db, "albuns", album, "originais", foto));
    const dados = d.exists() ? d.data().dados : "";
    return imagemOk(dados) ? dados : "";
}
async function apagarFoto(album, foto, novaCapa) {
    const n = await conectar();
    const lote = n.fs.writeBatch(n.db);
    lote.delete(n.fs.doc(n.db, "albuns", album, "fotos", foto));
    lote.delete(n.fs.doc(n.db, "albuns", album, "originais", foto));
    lote.update(n.fs.doc(n.db, "albuns", album), { total: n.fs.increment(-1), ...(novaCapa !== null ? { capa: novaCapa } : {}) });
    await lote.commit();
}
// ---------- mensagens de erro em português ----------
function mensagemDeErro(e) {
    const codigo = e && typeof e === "object" && "code" in e ? String(e.code) : "";
    if (codigo === "auth/popup-closed-by-user" || codigo === "auth/cancelled-popup-request")
        return "";
    if (codigo === "permission-denied")
        return "Sem permissão para isso. Só quem criou o álbum pode fazer esta alteração.";
    if (codigo === "unavailable" || codigo === "auth/network-request-failed")
        return "Sem conexão com a internet. Tente de novo.";
    if (codigo === "auth/unauthorized-domain")
        return "Este endereço não está autorizado a fazer login. Use o site planejamento-viagem-app.web.app.";
    if (codigo === "auth/configuration-not-found" || codigo === "auth/operation-not-allowed")
        return "O login com Google ainda não foi ativado na Firebase.";
    if (codigo === "resource-exhausted")
        return "O limite gratuito da Firebase de hoje acabou. Tente amanhã.";
    if (e instanceof TypeError && /import|fetch|module/i.test(e.message))
        return "Não consegui carregar a Firebase. Confira a internet.";
    return "Algo deu errado" + (e instanceof Error && e.message ? `: ${e.message}` : ".");
}
const IC = (d) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const PIN = IC('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>');
const CARRO = IC('<path d="M19 17h2v-4l-2-1-2-5H7l-2 5-2 1v4h2M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>');
// ---------- cenas de cada dia ----------
const coqueiro = (x, e = 1) => `<g transform="translate(${x} 108) scale(${e})"><path d="M0 0q-6-28 6-48" stroke="#6d5233" stroke-width="5" fill="none"/><g fill="#2f7a4e"><path d="M6-48q-20-14-32 2q16-8 32-2"/><path d="M6-48q-6-22-28-18q18 4 28 18"/><path d="M6-48q4-24 26-20q-16 4-26 20"/><path d="M6-48q20-14 32 4q-16-10-32-4"/></g></g>`;
const barco = (x, y, vela) => `<g transform="translate(${x} ${y})"><g class="balanca">${vela ? '<path d="M22 0v-34q18 14 14 32Z" fill="#fff"/><path d="M19 0v-28q-12 12-12 28Z" fill="#fde7b5"/>' : '<path d="M12 0l8-12h16l6 12Z" fill="#fff"/>'}<path d="M0 0h50l-9 11H9Z" fill="#c2553a"/></g></g>`;
const peixe = (x, y) => `<g transform="translate(${x} ${y})"><g class="nada"><ellipse rx="8" ry="4.5" fill="#ffc94d"/><path d="M7 0l8-5v10Z" fill="#ffc94d"/><circle cx="-3" cy="-1" r="1" fill="#123"/></g></g>`;
// Avião de perfil com o bico para a direita. O grupo de fora dá a posição parada;
// o .voa atravessa o céu e o .balanca sobe e desce de leve.
const janelas = [-20, -15, -10, -5, 0, 5, 10, 15, 20].map(x => `<circle cx="${x}" cy="-1" r="1.2"/>`).join("");
const aviao = `<g transform="translate(150 32) rotate(-3) scale(.9)"><g class="voa"><g class="balanca">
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
const CENAS = [
    aviao + coqueiro(330) + coqueiro(362, .7),
    barco(150, 80, true) + peixe(60, 100) + peixe(270, 106) + peixe(300, 96),
    '<ellipse cx="120" cy="100" rx="52" ry="11" fill="#9fe3d4"/><ellipse cx="262" cy="106" rx="40" ry="8" fill="#9fe3d4"/>' + peixe(118, 100) + peixe(262, 106) + coqueiro(30) + coqueiro(368, .8),
    '<path d="M210 84q50-52 90-30t58 30Z" fill="#2f6b47"/>' + coqueiro(282, .6) + barco(80, 86, false),
    '<g transform="translate(170 40)"><path d="M0 52V24q14-4 26-22q12 18 26 22v28Z" fill="#fffdf6"/><path d="M26 2v-12M21-6h10" stroke="#5c3a20" stroke-width="2"/><path d="M19 52V38a7 7 0 0 1 14 0v14Z" fill="#6b4526"/></g>' + coqueiro(70) + coqueiro(330, .8)
];
// Com mais de cinco dias, as cenas se repetem.
const cena = (dia) => { const i = dia % CENAS.length; return `<svg class="cena" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Toque para ver o sol se mexer"><rect width="400" height="120" fill="#bfe3ea"/><circle class="sol" cx="${40 + i * 80}" cy="30" r="17" fill="#ffd66b"/><rect y="76" width="400" height="44" fill="#1f8a94"/><path class="onda" d="M-40 80q20-8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0v8H-40Z" fill="#2a9ca0"/><path d="M0 108q100-12 200 0t200-4v16H0Z" fill="#efd9a8"/><path d="M0 108q100-12 200 0t200-4v16H0Z" fill="url(#graosAreia)"/><path d="M0 108q100-12 200 0t200-4" fill="none" stroke="#c9a468" stroke-width="1.6" opacity=".5"/>${CENAS[i]}</svg>`; };
// ---------- faixa da maré seca: 2 h antes e 2 h depois da maré mais baixa ----------
const mare = (d) => d.mareBaixa
    ? `<div class="mare"><div class="faixa"><span></span></div><div class="horas"><span>${somarHora(d.mareBaixa, -120)}</span><b>${formatarHora(d.mareBaixa)} mais seca</b><span>${somarHora(d.mareBaixa, 120)}</span></div></div>`
    : "";
// ---------- chuva de conchas ao terminar um dia ----------
function festa() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
    for (let i = 0; i < 24; i++) {
        const c = document.createElement("i");
        c.className = "confete";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = ["#ffd66b", "#e8836b", "#2a9ca0", "#2f7a4e"][i % 4];
        c.style.animationDelay = Math.random() * .5 + "s";
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 2600);
    }
}
// ---------- mala ----------
function renderMala() {
    const itens = viagem.mala;
    if (editando) {
        $("#malaCard").innerHTML = `<h2>🎒 Mala</h2>
      <p class="sub">Toque no × para tirar um item da lista.</p>
      <div class="linha">${itens
            .map((n, i) => `<span class="chip">${esc(n)}<button type="button" data-a="tirarMala" data-i="${i}" aria-label="Tirar ${esc(n)}">×</button></span>`)
            .join("")}</div>
      <div class="linha novoItem"><label class="campo"><span>Novo item</span><input id="novoItem" placeholder="Ex.: Guarda-chuva" maxlength="60"></label><button type="button" data-a="porMala">➕ Adicionar</button></div>`;
        return;
    }
    const n = itens.filter((x) => naMala.has(x)).length;
    $("#malaCard").innerHTML = `<h2>🎒 Mala</h2>
    <div class="sub">${!itens.length ? "Nenhum item ainda." : n === itens.length ? "Mala pronta, pode ir 🏖️" : `${n} de ${itens.length} na mala`}</div>
    <div class="linha">${itens
        .map((x, i) => `<button data-mala="${i}" class="${naMala.has(x) ? "on" : ""}" aria-pressed="${naMala.has(x)}">${esc(x)}</button>`)
        .join("")}</div>
    <p class="sub" style="margin-top:8px">${itens.length ? "Toque no que já está na mala." : "Use ✏️ Editar viagem para montar a lista."}</p>`;
}
// ---------- tabelas de resumo, montadas a partir dos dias ----------
const tabela = (cabecalho, linhas) => "<tr>" + cabecalho.map((c) => `<th>${esc(c)}</th>`).join("") + "</tr>" +
    linhas.map((l) => "<tr>" + l.map((c) => `<td>${esc(c)}</td>`).join("") + "</tr>").join("");
function renderTabelas() {
    const temMare = viagem.dias.some((d) => d.mareBaixa);
    $("#resumoTit").textContent = temMare ? "🌊 Marés e deslocamentos" : "📅 Resumo dos dias";
    const cab = ["Data", "Dia", "Saída", "Primeiro trecho", "Total"].concat(temMare ? ["Maré baixa"] : []);
    const linhas = viagem.dias.map((d, i) => {
        const dt = dataDoDia(viagem, i);
        return [
            dt ? `${ddmm(dt)} (${semana(dt)})` : `Dia ${i + 1}`,
            d.titulo || `Dia ${i + 1}`,
            d.paradas[0]?.hora || "",
            d.trechos[0]?.distancia || "",
            d.total,
        ].concat(temMare ? [d.mareBaixa ? formatarHora(d.mareBaixa) : "—"] : []);
    });
    $("#mares").innerHTML = tabela(cab, linhas);
    $("#notaMare").hidden = !temMare;
    const restaurantes = viagem.dias.flatMap((d, i) => d.paradas.flatMap((p) => p.restaurantes.filter((r) => r.nome.trim()).map((r) => [r.nome, r.onde, `${p.tipo || p.titulo || "Parada"} (Dia ${i + 1})`, r.pedir])));
    $("#gastro").innerHTML = tabela(["Restaurante", "Onde fica", "Quando", "Sugestão"], restaurantes);
    $("#gastroCard").hidden = !restaurantes.length;
}
// ---------- estado da tela ----------
let atual = 0;
let filtro = "todas";
let editando = false;
const abertos = new Set();
const nomeDoDia = (i) => viagem.dias[i].titulo || `Dia ${i + 1}`;
const diaCompleto = (d) => d.paradas.length > 0 && d.paradas.every((p) => feitos.has(p.id));
function rotuloData(i) {
    const dt = dataDoDia(viagem, i);
    return dt ? `${semana(dt)} ${ddmm(dt)}` : "";
}
// ---------- cabeçalho e abas ----------
function renderCabecalho() {
    document.title = viagem.titulo || "Planner de viagem";
    $("#titulo").textContent = viagem.titulo || "Minha viagem";
    const quando = [periodo(viagem), viagem.grupo].filter(Boolean).join(", ");
    $("#subtitulo").innerHTML = [quando && esc(quando), viagem.base && "Base: " + esc(viagem.base)].filter(Boolean).join("<br>");
}
function renderAbas() {
    const abas = viagem.dias.map((d, i) => {
        const icone = diaCompleto(d) ? "✅" : d.destaque ? "⭐" : "🌴";
        return `<button data-dia="${i}" class="${i === atual ? "on" : ""}" aria-pressed="${i === atual}">${icone} Dia ${i + 1}<small>${rotuloData(i) || "&nbsp;"}</small></button>`;
    });
    if (editando)
        abas.push(`<button type="button" class="maisDia" data-a="add" data-e="dias" data-novo="dia">➕ Dia<small>novo</small></button>`);
    const nav = $("#abas");
    nav.innerHTML = abas.join("");
    // Com muitos dias as abas rolam para o lado: centraliza a do dia aberto.
    const on = nav.querySelector("button.on");
    if (on && nav.scrollWidth > nav.clientWidth)
        nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
}
// ---------- roteiro do dia ----------
function parada(p) {
    const f = feitos.has(p.id);
    if ((filtro === "pendentes" && f) || (filtro === "feitas" && !f))
        return "";
    const rest = p.restaurantes
        .filter((r) => r.nome || r.onde || r.pedir)
        .map((r) => `<div class="rest"><b>🍽️ ${esc(r.nome || "Restaurante")}</b>${r.onde ? `<div class="sub">${esc(r.onde)}</div>` : ""}${r.pedir ? `Sugestão: ${esc(r.pedir)}` : ""}</div>`)
        .join("");
    const mapa = p.mapa
        ? `<div class="linha"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapa)}">📍 Abrir no Google Maps</a></div>`
        : "";
    const corpo = (p.descricao ? `<p>${quebra(p.descricao)}</p>` : "") + rest + mapa;
    const titulo = p.titulo || "Parada sem nome";
    return `<div class="stop ${f ? "feito" : ""}"><input type="checkbox" data-id="${p.id}" aria-label="Concluído: ${esc(titulo)}" ${f ? "checked" : ""}>
  <details data-k="${p.id}" ${abertos.has(p.id) ? "open" : ""}><summary>${p.hora ? `<span class="hora">🕒 ${esc(p.hora)}</span>` : ""}<span class="tit">${esc(titulo)}</span>${p.tipo ? `<span class="tag ${p.tipo === "Maré baixa" ? "mare-tag" : ""}">${esc(p.tipo)}</span>` : ""}${p.distancia ? `<span class="tag km">${esc(p.distancia)}</span>` : ""}</summary>
  <div class="corpo">${corpo || '<p class="sub">Sem detalhes.</p>'}</div></details></div>`;
}
function trechos(d) {
    if (!d.trechos.length && !d.total)
        return "";
    // Destaca os pontos que começam como o nome da hospedagem (as duas primeiras palavras).
    const prefixo = viagem.base.trim().split(/[\s,]+/).slice(0, 2).join(" ");
    const base = (s) => (prefixo && s.startsWith(prefixo) ? "base" : "");
    const linhas = d.trechos
        .map((t, i) => {
        const repete = i > 0 && d.trechos[i - 1].para.split(" (")[0] === t.de;
        const de = repete ? "" : `<div class="ponto ${base(t.de)}"${i ? ' style="margin-top:16px"' : ""}>${esc(t.de)}</div>`;
        return `${de}<div class="leg">🚗 ${esc(t.distancia)}</div><div class="ponto ${base(t.para)}">${esc(t.para)}</div>`;
    })
        .join("");
    return `<section class="card"><h2>🚗 Trechos de carro</h2>${linhas}${d.total ? `<p class="total">Total do dia: ${esc(d.total)}</p>` : ""}</section>`;
}
function telaDia(i) {
    const d = viagem.dias[i];
    const n = d.paradas.filter((p) => feitos.has(p.id)).length;
    const lista = d.paradas.length
        ? d.paradas.map(parada).join("") || '<p class="sub">Nada neste filtro</p>'
        : '<p class="sub vazio">Nenhuma parada neste dia ainda. Toque em ✏️ Editar viagem para adicionar.</p>';
    return `<section class="card">${cena(i)}${d.destaque ? `<span class="tag top">⭐ ${esc(d.destaque)}</span>` : ""}<h2>${esc(nomeDoDia(i))}</h2>${d.nota ? `<span class="tag mare-tag">${d.mareBaixa ? "🌊" : "📌"} ${esc(d.nota)}</span>` : ""}${mare(d)}
  ${d.paradas.length ? `<div class="bar"><i style="width:${(n / d.paradas.length) * 100}%"></i></div><div class="sub">${n} de ${d.paradas.length} paradas feitas</div>` : ""}</section>
  <div class="sep">🌴🥥🌴</div><div class="rota">${lista}</div>${trechos(d)}`;
}
// ---------- progresso ----------
function renderProgresso() {
    const ids = idsDaViagem();
    const n = ids.filter((id) => feitos.has(id)).length;
    const fr = ids.length ? n / ids.length : 0;
    $("#progTxt").textContent = ids.length ? `${n} de ${ids.length} concluídas (${Math.round(fr * 100)}%)` : "Ainda não há paradas.";
    $("#progBar").style.left = `calc(${fr * 100}% - ${fr * 64}px)`;
    $("#filtros").innerHTML = [["todas", "Todas"], ["pendentes", "Pendentes"], ["feitas", "Feitas"]]
        .map(([v, t]) => `<button data-f="${v}" class="${filtro === v ? "on" : ""}" aria-pressed="${filtro === v}">${t}</button>`)
        .join("");
}
// ---------- mapa esquemático ----------
const classeRef = (r) => (r.estilo === "base" ? "b" : r.estilo === "faixa" ? "estrada" : "");
function renderMapa() {
    const card = $("#mapaCard");
    if (editando) {
        card.hidden = false;
        card.innerHTML = editorMapa();
        return;
    }
    card.hidden = !viagem.mapaNota && !viagem.referencias.length;
    card.innerHTML = `<h2>🗺️ Mapa esquemático</h2>${viagem.mapaNota ? `<p style="font-size:.85rem">${quebra(viagem.mapaNota)}</p>` : ""}
  <div class="eixo">${viagem.referencias
        .map((r) => `<div class="${classeRef(r)}">${r.titulo ? `<b>${esc(r.titulo)}</b>${r.texto ? "<br>" : ""}` : ""}${quebra(r.texto)}</div>`)
        .join("")}</div>`;
}
// ---------- tudo ----------
function render() {
    atual = Math.min(atual, viagem.dias.length - 1);
    document.body.classList.toggle("editando", editando);
    $("#editar").innerHTML = editando ? "✓ Pronto" : "✏️ Editar viagem";
    $("#editar").setAttribute("aria-pressed", String(editando));
    renderCabecalho();
    renderCapa();
    renderAbas();
    const ed = $("#editorViagem");
    ed.hidden = !editando;
    ed.innerHTML = editando ? editorViagem() : "";
    $("#dia").innerHTML = editando ? editorDia(atual) : telaDia(atual);
    renderProgresso();
    renderMala();
    renderMapa();
    renderTabelas();
}
// ---------- modo edição: cada parte da tela vira campos ----------
// Cada campo tem data-e com o caminho do dado na viagem, ex.: "dias.0.paradas.2.titulo".
function campo(rotulo, caminho, valor, o = {}) {
    const dica = o.dica ? ` placeholder="${esc(o.dica)}"` : "";
    const entrada = o.area
        ? `<textarea data-e="${caminho}" rows="3"${dica}>${esc(valor)}</textarea>`
        : `<input data-e="${caminho}" type="${o.tipo || "text"}" value="${esc(valor)}"${dica}${o.lista ? ` list="${o.lista}"` : ""}>`;
    return `<label class="campo${o.larg ? " larg" : ""}"><span>${rotulo}</span>${entrada}${o.ajuda ? `<small>${o.ajuda}</small>` : ""}</label>`;
}
function escolha(rotulo, caminho, valor, opcoes) {
    return `<label class="campo"><span>${rotulo}</span><select data-e="${caminho}">${opcoes
        .map(([v, t]) => `<option value="${v}"${v === valor ? " selected" : ""}>${t}</option>`)
        .join("")}</select></label>`;
}
// Botões de subir, descer e excluir de um item de lista.
function acoes(caminho, i, total, nome) {
    return `<div class="acoes">
    <button type="button" class="ico" data-a="up" data-e="${caminho}" aria-label="Subir ${nome}" title="Subir"${i === 0 ? " disabled" : ""}>↑</button>
    <button type="button" class="ico" data-a="down" data-e="${caminho}" aria-label="Descer ${nome}" title="Descer"${i === total - 1 ? " disabled" : ""}>↓</button>
    <button type="button" class="ico perigo" data-a="del" data-e="${caminho}" aria-label="Excluir ${nome}" title="Excluir">🗑️</button>
  </div>`;
}
const adicionar = (caminho, novo, texto) => `<button type="button" class="add" data-a="add" data-e="${caminho}" data-novo="${novo}">➕ ${texto}</button>`;
const TIPOS = ["Chegada", "Deslocamento", "Passeio", "Maré baixa", "Café da manhã", "Almoço", "Jantar", "Compras", "Abastecimento", "Tarde livre", "Dia livre", "Retorno"];
// ---------- sobre a viagem ----------
function editorViagem() {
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
function editorParada(i, j) {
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
function editorDia(i) {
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
function editorMapa() {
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
const alb = {
    estado: "parado",
    erro: "",
    usuario: null,
    albuns: [],
    aberto: null,
    fotos: [],
    pararAlbuns: null,
    pararFotos: null,
    iniciado: false,
};
const originais = new Map();
const albumAberto = () => alb.albuns.find((a) => a.id === alb.aberto);
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
// ---------- trocar de página: #album na barra de endereço ----------
const naPaginaAlbum = () => location.hash === "#album";
function mostrarPagina() {
    const album = naPaginaAlbum();
    document.body.classList.toggle("naAlbum", album);
    $("#paginaRoteiro").hidden = album;
    $("#paginaAlbum").hidden = !album;
    document.querySelectorAll("[data-pagina]").forEach((b) => {
        const on = b.dataset.pagina === (album ? "album" : "roteiro");
        b.classList.toggle("on", on);
        if (on)
            b.setAttribute("aria-current", "page");
        else
            b.removeAttribute("aria-current");
    });
    if (album)
        iniciarAlbum();
}
function irParaPagina(p) {
    if ((p === "album") === naPaginaAlbum())
        return;
    history.pushState(null, "", p === "album" ? "#album" : location.pathname + location.search);
    mostrarPagina();
    scrollTo(0, 0);
}
// ---------- conexão e conta ----------
function pararOuvintes() {
    alb.pararAlbuns?.();
    alb.pararFotos?.();
    alb.pararAlbuns = alb.pararFotos = null;
}
function falhou(e) {
    const msg = mensagemDeErro(e);
    if (!msg)
        return;
    alb.estado = "erro";
    alb.erro = msg;
    renderAlbum();
}
function iniciarAlbum() {
    if (alb.iniciado)
        return renderAlbum();
    alb.iniciado = true;
    if (!location.protocol.startsWith("http")) {
        alb.estado = "sem-site";
        return renderAlbum();
    }
    alb.estado = "carregando";
    renderAlbum();
    observarUsuario(async (u) => {
        alb.usuario = u;
        pararOuvintes();
        alb.aberto = null;
        if (!u) {
            alb.estado = "entrar";
            return renderAlbum();
        }
        alb.estado = "carregando";
        renderAlbum();
        try {
            alb.estado = "pronto";
            alb.pararAlbuns = await observarAlbuns((lista) => {
                alb.albuns = lista;
                if (alb.aberto && !albumAberto())
                    fecharAlbum();
                renderAlbum();
            }, falhou);
            renderAlbum();
        }
        catch (e) {
            falhou(e);
        }
    }).catch((e) => {
        alb.iniciado = false;
        falhou(e);
    });
}
async function abrirAlbum(id) {
    alb.pararFotos?.();
    alb.aberto = id;
    alb.fotos = [];
    renderAlbum();
    scrollTo(0, 0);
    try {
        alb.pararFotos = await observarFotos(id, (lista) => {
            alb.fotos = lista;
            renderAlbum();
            atualizarVisor();
        }, falhou);
    }
    catch (e) {
        falhou(e);
    }
}
function fecharAlbum() {
    alb.pararFotos?.();
    alb.pararFotos = null;
    alb.aberto = null;
    alb.fotos = [];
}
// ---------- desenho da página ----------
function cartaoConta() {
    const u = alb.usuario;
    if (!u)
        return "";
    const foto = /^https:\/\//.test(u.foto) ? `<img src="${esc(u.foto)}" alt="" referrerpolicy="no-referrer">` : "";
    return `<div class="quem">${foto}<span>${esc(u.nome || u.email)}</span><button type="button" data-alb="sair">Sair</button></div>`;
}
function etiquetaDoAlbum(a) {
    if (!a.dono)
        return `<span class="etiqueta">👥 de ${esc(a.donoNome || "outra pessoa")}</span>`;
    return a.membros.length ? `<span class="etiqueta">👥 ${a.membros.length}</span>` : "";
}
function listaDeAlbuns() {
    const vazio = !alb.albuns.length;
    const novo = `<button type="button" class="quadroMais" data-alb="novo"><span class="mais" aria-hidden="true">+</span><span>Novo álbum</span></button>`;
    const capas = alb.albuns
        .map((a) => `<button type="button" class="capaAlbum" data-alb="abrir" data-id="${esc(a.id)}">
      ${a.capa ? `<img src="${a.capa}" alt="" loading="lazy">` : '<span class="semCapa" aria-hidden="true">📷</span>'}
      <span class="nome">${esc(a.nome)}</span><span class="qtd">${plural(a.total, "foto", "fotos")}${etiquetaDoAlbum(a)}</span></button>`)
        .join("");
    return `<div class="grade${vazio ? " vazia" : ""}">${novo}${capas}</div>
  ${vazio ? '<p class="sub centro">Toque no <b>+</b> para criar o primeiro álbum e escolher as fotos.</p>' : ""}`;
}
function albumAbertoHtml() {
    const a = albumAberto();
    if (!a)
        return '<p class="sub">Carregando…</p>';
    const fotos = alb.fotos
        .map((f, i) => `<button type="button" class="miniatura" data-alb="ver" data-i="${i}" aria-label="Ver foto ${i + 1}"><img src="${f.mini}" alt="" loading="lazy"></button>`)
        .join("");
    return `<div class="topo"><button type="button" data-alb="voltar">← Álbuns</button>
    ${a.dono
        ? `<div class="acoes"><button type="button" data-alb="compartilhar">👥 Compartilhar</button><button type="button" data-alb="renomear">✏️ Renomear</button><button type="button" class="perigo" data-alb="apagarAlbum">🗑️ Apagar álbum</button></div>`
        : ""}</div>
    <h2 class="nomeAlbum">${esc(a.nome)}</h2><p class="sub">${plural(a.total, "foto", "fotos")}${a.dono ? (a.membros.length ? ` · compartilhado com ${plural(a.membros.length, "pessoa", "pessoas")}` : "") : ` · compartilhado por ${esc(a.donoNome || "outra pessoa")}`}</p>
    <div class="grade fotos"><button type="button" class="quadroMais" data-alb="adicionar"><span class="mais" aria-hidden="true">+</span><span>Adicionar fotos</span></button>${fotos}</div>`;
}
function conteudoAlbum() {
    switch (alb.estado) {
        case "sem-site":
            return `<p>O álbum guarda as fotos na internet para você ver de qualquer aparelho. Ele funciona no site publicado:</p>
        <div class="linha"><a class="btn pri" href="https://planejamento-viagem-app.web.app/#album">Abrir o álbum no site</a></div>`;
        case "erro":
            return `<p>${esc(alb.erro)}</p><div class="linha"><button type="button" class="pri" data-alb="tentar">Tentar de novo</button></div>`;
        case "entrar":
            return `<p>As fotos ficam guardadas na internet, ligadas à sua conta Google, e só você, e quem você escolher, as vê.</p>
        <p class="sub">Entre com a sua conta Google para ver e adicionar fotos de qualquer aparelho.</p>
        <div class="linha"><button type="button" class="pri" data-alb="entrar">Entrar com Google</button></div>`;
        case "pronto":
            return alb.aberto ? albumAbertoHtml() : listaDeAlbuns();
        default:
            return '<p class="sub">Carregando…</p>';
    }
}
function renderAlbum() {
    if (!naPaginaAlbum())
        return;
    $("#paginaAlbum").innerHTML = `<section class="card"><div class="topo"><h2>📷 Álbum</h2>${cartaoConta()}</div>
    ${alb.estado === "pronto" && !alb.aberto ? '<p class="sub">Suas fotos da viagem, guardadas na sua conta Google.</p>' : ""}
    <div class="albumCorpo">${conteudoAlbum()}</div></section>`;
}
// ---------- janela de novo álbum / adicionar fotos / renomear ----------
let modo = "novo";
let escolhidas = [];
let enviando = false;
function abrirDialogo(m) {
    modo = m;
    limparEscolhidas();
    const a = albumAberto();
    $("#dialogoTitulo").textContent = m === "novo" ? "Novo álbum" : m === "adicionar" ? `Adicionar fotos em “${a ? a.nome : ""}”` : "Renomear álbum";
    $("#campoNome").hidden = m === "adicionar";
    $("#campoFotos").hidden = m === "renomear";
    $("#nomeAlbum").value = m === "renomear" && a ? a.nome : "";
    $("#dialogoOk").textContent = m === "novo" ? "Criar álbum" : m === "adicionar" ? "Enviar fotos" : "Salvar";
    $("#dialogoErro").textContent = "";
    $("#envio").hidden = true;
    $("#dialogoAlbum").showModal();
    (m === "adicionar" ? $("#escolherFotos") : $("#nomeAlbum")).focus();
}
function limparEscolhidas() {
    escolhidas.forEach((e) => URL.revokeObjectURL(e.url));
    escolhidas = [];
    renderEscolhidas();
}
function juntarEscolhidas(arquivos) {
    for (const arquivo of Array.from(arquivos)) {
        if (!arquivo.type.startsWith("image/"))
            continue;
        escolhidas.push({ arquivo, url: URL.createObjectURL(arquivo) });
    }
    renderEscolhidas();
}
function renderEscolhidas() {
    $("#previas").innerHTML = escolhidas
        .map((e, i) => `<div class="previa"><img src="${e.url}" alt=""><button type="button" data-alb="tirarEscolhida" data-i="${i}" aria-label="Tirar esta foto">×</button></div>`)
        .join("");
    // Arquivo que o navegador não consegue abrir: aviso no lugar da prévia.
    document.querySelectorAll("#previas img").forEach((img) => img.addEventListener("error", () => {
        const caixa = img.parentElement;
        caixa.classList.add("ruim");
        img.replaceWith(document.createTextNode("⚠️ não abre"));
    }));
    $("#qtdEscolhidas").textContent = escolhidas.length ? plural(escolhidas.length, "foto escolhida", "fotos escolhidas") : "";
}
function travarDialogo(travar) {
    enviando = travar;
    document.querySelectorAll("#dialogoAlbum button").forEach((b) => (b.disabled = travar));
    $("#nomeAlbum").disabled = travar;
}
async function confirmarDialogo() {
    if (enviando)
        return;
    const erro = $("#dialogoErro");
    const nome = $("#nomeAlbum").value.trim();
    erro.textContent = "";
    if (modo !== "adicionar" && !nome) {
        erro.textContent = "Dê um nome ao álbum.";
        return $("#nomeAlbum").focus();
    }
    if (modo === "adicionar" && !escolhidas.length) {
        erro.textContent = "Escolha pelo menos uma foto.";
        return;
    }
    travarDialogo(true);
    try {
        if (modo === "renomear") {
            await renomearAlbum(alb.aberto, nome);
            $("#dialogoAlbum").close();
            return;
        }
        const id = modo === "novo" ? await criarAlbum(nome) : alb.aberto;
        const total = escolhidas.length;
        let capa = modo === "novo" || !(albumAberto() && albumAberto().capa);
        let ruins = 0;
        if (total)
            $("#envio").hidden = false;
        for (let i = 0; i < total; i++) {
            $("#envioTxt").textContent = `Enviando ${i + 1} de ${total}…`;
            $("#envioBarra").style.width = `${(i / total) * 100}%`;
            try {
                await adicionarFoto(id, await prepararFoto(escolhidas[i].arquivo), capa);
                capa = false;
            }
            catch (e) {
                if (!(e instanceof FotoInvalida))
                    throw e;
                ruins++;
            }
        }
        $("#envioBarra").style.width = "100%";
        $("#dialogoAlbum").close();
        if (modo === "novo")
            abrirAlbum(id);
        const enviadas = total - ruins;
        toast(ruins
            ? `${plural(enviadas, "foto enviada", "fotos enviadas")}. ${plural(ruins, "não pôde ser lida", "não puderam ser lidas")} (formato não suportado).`
            : modo === "novo"
                ? `Álbum criado${total ? ` com ${plural(total, "foto", "fotos")}` : ""}.`
                : `${plural(enviadas, "foto enviada", "fotos enviadas")}.`);
    }
    catch (e) {
        erro.textContent = mensagemDeErro(e) || "Não foi possível concluir.";
    }
    finally {
        travarDialogo(false);
    }
}
// ---------- compartilhar ----------
const EMAIL_VALIDO = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;
function renderMembros() {
    const a = albumAberto();
    const lista = a ? a.membros : [];
    $("#listaMembros").innerHTML = lista.length
        ? lista.map((m) => `<li><span>${esc(m)}</span><button type="button" class="perigo" data-alb="tirarMembro" data-email="${esc(m)}">Remover</button></li>`).join("")
        : '<li class="vazio">Ainda não há ninguém. Só você vê este álbum.</li>';
}
function abrirCompartilhar() {
    const a = albumAberto();
    if (!a || !a.dono)
        return;
    $("#compTitulo").textContent = `Compartilhar “${a.nome}”`;
    $("#emailMembro").value = "";
    $("#compErro").textContent = "";
    renderMembros();
    $("#dialogoCompartilhar").showModal();
    $("#emailMembro").focus();
}
async function mudarMembros(novos, aviso) {
    const a = albumAberto();
    if (!a)
        return;
    try {
        await compartilharAlbum(a.id, novos);
        a.membros = novos; // o banco avisa em seguida; isto só adianta a tela
        renderMembros();
        renderAlbum();
        toast(aviso);
    }
    catch (e) {
        $("#compErro").textContent = mensagemDeErro(e) || "Não foi possível salvar.";
    }
}
async function adicionarMembro() {
    const a = albumAberto();
    const campo = $("#emailMembro");
    const erro = $("#compErro");
    const email = campo.value.trim().toLowerCase();
    erro.textContent = "";
    if (!a)
        return;
    if (!EMAIL_VALIDO.test(email)) {
        erro.textContent = "Digite um e-mail válido, como nome@gmail.com.";
        return campo.focus();
    }
    if (alb.usuario && email === alb.usuario.email.toLowerCase()) {
        erro.textContent = "Este é o seu próprio e-mail: você já tem acesso.";
        return;
    }
    if (a.membros.includes(email)) {
        erro.textContent = "Essa pessoa já tem acesso.";
        return;
    }
    if (a.membros.length >= 20) {
        erro.textContent = "O limite é de 20 pessoas por álbum.";
        return;
    }
    campo.value = "";
    await mudarMembros([...a.membros, email], `${email} agora vê o álbum.`);
}
// ---------- visualizador de fotos ----------
let visorId = null;
const indiceNoVisor = () => alb.fotos.findIndex((f) => f.id === visorId);
function abrirVisor(i) {
    const f = alb.fotos[i];
    if (!f)
        return;
    visorId = f.id;
    const v = $("#visor");
    if (!v.open)
        v.showModal();
    atualizarVisor();
}
function atualizarVisor() {
    const v = $("#visor");
    if (!v.open || !visorId || !alb.aberto)
        return;
    const i = indiceNoVisor();
    if (i < 0)
        return v.close();
    const f = alb.fotos[i];
    const album = alb.aberto;
    const img = $("#visorImg");
    const baixar = $("#visorBaixar");
    const nomeArquivo = (albumAberto()?.nome || "foto").replace(/[\\/:*?"<>|]+/g, "-");
    $("#visorTxt").textContent = `${i + 1} de ${alb.fotos.length}`;
    $("#visorAnterior").disabled = i === 0;
    $("#visorProxima").disabled = i === alb.fotos.length - 1;
    $("#visorApagar").hidden = !(albumAberto() && albumAberto().dono);
    const mostrar = (dados) => {
        img.src = dados;
        baixar.href = dados;
        baixar.download = `${nomeArquivo} ${i + 1}.jpg`;
    };
    const pronto = originais.get(f.id);
    if (pronto)
        return mostrar(pronto);
    mostrar(f.mini);
    pegarOriginal(album, f.id)
        .then((dados) => {
        if (!dados)
            return;
        originais.set(f.id, dados);
        if (visorId === f.id)
            mostrar(dados);
    })
        .catch(() => { });
}
async function apagarFotoDoVisor() {
    const i = indiceNoVisor();
    const f = alb.fotos[i];
    const a = albumAberto();
    if (!f || !a)
        return;
    const outra = alb.fotos[i + 1] || alb.fotos[i - 1];
    visorId = outra ? outra.id : null;
    try {
        await apagarFoto(a.id, f.id, a.capa === f.mini ? (outra ? outra.mini : "") : null);
        originais.delete(f.id);
        if (!outra)
            $("#visor").close();
        toast("Foto apagada.");
    }
    catch (e) {
        visorId = f.id;
        toast(mensagemDeErro(e) || "Não foi possível apagar.");
    }
}
// ---------- cliques da página Álbum e das janelas ----------
document.addEventListener("click", async (e) => {
    const el = e.target;
    const pg = el.closest("[data-pagina]");
    if (pg)
        return irParaPagina(pg.dataset.pagina || "");
    // Clique fora da caixa fecha a janela (o próprio <dialog> é o fundo).
    if (el instanceof HTMLDialogElement && !enviando)
        return el.close();
    if (el.classList.contains("visorImg"))
        return $("#visor").close();
    const b = el.closest("[data-alb]");
    if (!b || b.disabled)
        return;
    const a = b.dataset.alb;
    try {
        if (a === "entrar")
            await entrarComGoogle();
        else if (a === "sair")
            await sairDaConta();
        else if (a === "tentar") {
            alb.iniciado = false;
            iniciarAlbum();
        }
        else if (a === "novo")
            abrirDialogo("novo");
        else if (a === "adicionar")
            abrirDialogo("adicionar");
        else if (a === "compartilhar")
            abrirCompartilhar();
        else if (a === "fecharCompartilhar")
            $("#dialogoCompartilhar").close();
        else if (a === "tirarMembro") {
            const atual = albumAberto();
            const quem = b.dataset.email || "";
            if (atual && confirmar(b, "Tocar de novo para remover"))
                await mudarMembros(atual.membros.filter((m) => m !== quem), `${quem} não vê mais o álbum.`);
        }
        else if (a === "copiarLink") {
            const url = location.href.split("#")[0] + "#album";
            try {
                await navigator.clipboard.writeText(url);
                toast("Link copiado. A pessoa entra com a conta Google do e-mail adicionado.");
            }
            catch (e2) {
                window.prompt("Copie o link do álbum:", url);
            }
        }
        else if (a === "renomear")
            abrirDialogo("renomear");
        else if (a === "abrir")
            abrirAlbum(b.dataset.id || "");
        else if (a === "voltar") {
            fecharAlbum();
            renderAlbum();
        }
        else if (a === "apagarAlbum") {
            const atual = albumAberto();
            if (!atual || !confirmar(b, `Tocar de novo para apagar ${plural(atual.total, "foto", "fotos")}`))
                return;
            b.disabled = true;
            b.textContent = "Apagando…";
            await apagarAlbum(atual.id);
            toast(`Álbum “${atual.nome}” apagado.`);
        }
        else if (a === "cancelar")
            $("#dialogoAlbum").close();
        else if (a === "tirarEscolhida") {
            const [tirada] = escolhidas.splice(Number(b.dataset.i), 1);
            if (tirada)
                URL.revokeObjectURL(tirada.url);
            renderEscolhidas();
        }
        else if (a === "ver")
            abrirVisor(Number(b.dataset.i));
        else if (a === "anterior")
            abrirVisor(indiceNoVisor() - 1);
        else if (a === "proxima")
            abrirVisor(indiceNoVisor() + 1);
        else if (a === "fecharVisor")
            $("#visor").close();
        else if (a === "apagarFoto") {
            if (confirmar(b, "Tocar de novo para apagar"))
                await apagarFotoDoVisor();
        }
    }
    catch (erro) {
        const msg = mensagemDeErro(erro);
        if (msg)
            toast(msg);
        renderAlbum();
    }
});
$("#formCompartilhar").addEventListener("submit", (e) => {
    e.preventDefault();
    adicionarMembro();
});
$("#formAlbum").addEventListener("submit", (e) => {
    e.preventDefault();
    confirmarDialogo();
});
$("#dialogoAlbum").addEventListener("cancel", (e) => {
    if (enviando)
        e.preventDefault();
});
$("#dialogoAlbum").addEventListener("close", limparEscolhidas);
$("#visor").addEventListener("close", () => {
    visorId = null;
    $("#visorImg").removeAttribute("src");
});
$("#fotosAlbum").addEventListener("change", (e) => {
    const input = e.currentTarget;
    if (input.files)
        juntarEscolhidas(input.files);
    input.value = "";
});
$("#escolherFotos").addEventListener("click", () => $("#fotosAlbum").click());
$("#nomeAlbum").addEventListener("input", () => ($("#dialogoErro").textContent = ""));
const areaFotos = $("#campoFotos");
areaFotos.addEventListener("dragover", (e) => {
    e.preventDefault();
    areaFotos.classList.add("arrastando");
});
areaFotos.addEventListener("dragleave", () => areaFotos.classList.remove("arrastando"));
areaFotos.addEventListener("drop", (e) => {
    e.preventDefault();
    areaFotos.classList.remove("arrastando");
    if (e.dataTransfer)
        juntarEscolhidas(e.dataTransfer.files);
});
document.addEventListener("keydown", (e) => {
    if (!$("#visor").open)
        return;
    if (e.key === "ArrowLeft")
        abrirVisor(indiceNoVisor() - 1);
    if (e.key === "ArrowRight")
        abrirVisor(indiceNoVisor() + 1);
});
window.addEventListener("popstate", mostrarPagina);
// ---------- capa com a contagem regressiva ----------
function renderCapa() {
    $("#boasVindas").textContent = viagem.boasVindas || "Bem-vindos à nossa viagem!";
    const inicio = dataDoDia(viagem, 0);
    const conta = $("#conta");
    if (!inicio) {
        conta.innerHTML = "";
        return;
    }
    const h = new Date();
    const n = Math.round((Date.UTC(inicio.getFullYear(), inicio.getMonth(), inicio.getDate()) - Date.UTC(h.getFullYear(), h.getMonth(), h.getDate())) / 864e5);
    const ultimo = viagem.dias.length - 1;
    conta.innerHTML =
        n > 1 ? `Faltam<b>${n}</b>dias para ${porExtenso(inicio, true)}`
            : n === 1 ? "Falta<b>1</b>dia"
                : n === 0 ? "<b>É hoje</b>Boa viagem"
                    : n >= -ultimo ? "<b>Chegou</b>Estamos viajando"
                        : "<b>Fim</b>Que viagem boa";
}
function fecharCapa(editar) {
    $("#capa").hidden = true;
    document.body.style.overflow = "";
    editando = editar;
    render();
    scrollTo(0, 0);
}
const pegar = (caminho) => caminho.split(".").reduce((o, k) => (o == null ? o : o[k]), viagem);
function separar(caminho) {
    const partes = caminho.split(".");
    const chave = partes.pop();
    return [partes.length ? pegar(partes.join(".")) : viagem, chave];
}
const ehDia = (caminho) => /^dias\.\d+$/.test(caminho);
// Depois de redesenhar, coloca o cursor no primeiro campo do item novo.
function focar(prefixo) {
    const el = document.querySelector(`[data-e^="${prefixo}"]`);
    if (!el)
        return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: "smooth", block: "center" });
}
function mudou() {
    salvarViagem();
    render();
}
// ---------- confirmação com dois toques ----------
let armado = null;
function confirmar(b, pergunta) {
    if (armado && armado.el === b) {
        clearTimeout(armado.t);
        armado = null;
        return true;
    }
    if (armado) {
        clearTimeout(armado.t);
        armado.el.innerHTML = armado.texto;
    }
    const atual = { el: b, texto: b.innerHTML, t: 0 };
    atual.t = window.setTimeout(() => {
        atual.el.innerHTML = atual.texto;
        if (armado === atual)
            armado = null;
    }, 3000);
    armado = atual;
    b.textContent = pergunta;
    return false;
}
// ---------- avisos rápidos, com "desfazer" quando a viagem é trocada ----------
let tempoAviso;
function toast(msg, desfazer) {
    const t = $("#toast");
    t.innerHTML = `<span>${esc(msg)}</span>${desfazer ? '<button type="button" id="desfazer">↩️ Desfazer</button>' : ""}`;
    t.hidden = false;
    if (desfazer) {
        $("#desfazer").onclick = () => {
            desfazer();
            t.hidden = true;
        };
    }
    clearTimeout(tempoAviso);
    tempoAviso = window.setTimeout(() => (t.hidden = true), desfazer ? 10000 : 5000);
}
function trocarViagem(nova, msg, limpar) {
    const antes = { viagem, feitos: new Set(feitos), naMala: new Set(naMala), atual };
    viagem = nova;
    atual = 0;
    if (limpar) {
        feitos.clear();
        naMala.clear();
    }
    salvarViagem();
    salvarFeitos();
    salvarMala();
    render();
    scrollTo(0, 0);
    toast(msg, () => {
        viagem = antes.viagem;
        feitos = antes.feitos;
        naMala = antes.naMala;
        atual = antes.atual;
        salvarViagem();
        salvarFeitos();
        salvarMala();
        render();
    });
}
// ---------- mala ----------
function porNaMala() {
    const campo = $("#novoItem");
    const item = campo.value.trim();
    if (!item)
        return campo.focus();
    if (viagem.mala.includes(item)) {
        toast("Esse item já está na lista.");
        return;
    }
    viagem.mala.push(item);
    mudou();
    $("#novoItem").focus();
}
// ---------- copiar ----------
async function copiar(txt) {
    const m = $("#manual");
    m.hidden = true;
    try {
        await navigator.clipboard.writeText(txt);
        $("#aviso").textContent = "Copiado! Agora é só colar no WhatsApp 🌴";
    }
    catch (e) {
        m.hidden = false;
        m.value = txt;
        m.select();
        let ok = false;
        try {
            ok = document.execCommand("copy");
        }
        catch (_) { }
        $("#aviso").textContent = ok ? "Copiado" : "Selecione o texto abaixo e copie.";
    }
}
async function copiarLinkViagem() {
    const url = location.href.split("#")[0] + "#v=" + (await codificarViagem(viagem));
    try {
        await navigator.clipboard.writeText(url);
        toast("Link copiado. Quem abrir vai poder carregar esta viagem.");
    }
    catch (e) {
        window.prompt("Copie o link da viagem:", url);
    }
}
function resumoWhatsApp() {
    const ids = idsDaViagem();
    const n = ids.filter((id) => feitos.has(id)).length;
    let t = `*${viagem.titulo || "Nossa viagem"}*\nProgresso: ${n}/${ids.length}\n`;
    viagem.dias.forEach((d, i) => {
        const dt = dataDoDia(viagem, i);
        t += `\n*Dia ${i + 1}${dt ? ` (${ddmm(dt)})` : ""} ${nomeDoDia(i)}*\n`;
        t += d.paradas.map((p) => [feitos.has(p.id) ? "✅" : "⬜", p.hora, p.titulo || "Parada sem nome"].filter(Boolean).join(" ")).join("\n") + "\n";
    });
    return t;
}
// ---------- botões do modo edição ----------
function acao(b) {
    const a = b.dataset.a;
    const c = b.dataset.e || "";
    if (a === "add") {
        const lista = pegar(c);
        const modelo = NOVOS[b.dataset.novo || ""];
        if (!Array.isArray(lista) || !modelo)
            return;
        lista.push(modelo());
        if (c === "dias")
            atual = lista.length - 1;
        mudou();
        focar(`${c}.${lista.length - 1}.`);
    }
    else if (a === "del") {
        const [lista, k] = separar(c);
        if (!Array.isArray(lista) || (ehDia(c) && lista.length <= 1))
            return;
        if (!confirmar(b, b.classList.contains("ico") ? "Excluir?" : "Tocar de novo para excluir"))
            return;
        const i = Number(k);
        lista.splice(i, 1);
        if (ehDia(c) && atual > i)
            atual--;
        mudou();
    }
    else if (a === "up" || a === "down") {
        const [lista, k] = separar(c);
        const i = Number(k);
        const j = a === "up" ? i - 1 : i + 1;
        if (!Array.isArray(lista) || j < 0 || j >= lista.length)
            return;
        [lista[i], lista[j]] = [lista[j], lista[i]];
        if (ehDia(c))
            atual = atual === i ? j : atual === j ? i : atual;
        mudou();
        const pai = c.slice(0, c.lastIndexOf("."));
        document.querySelector(`[data-a="${a}"][data-e="${pai}.${j}"]:not(:disabled)`)?.focus();
    }
    else if (a === "tirarMala") {
        viagem.mala.splice(Number(b.dataset.i), 1);
        mudou();
    }
    else if (a === "porMala") {
        porNaMala();
    }
    else if (a === "nova") {
        trocarViagem(viagemNova(), "Viagem nova criada. Comece pelo nome e pelo primeiro dia.", true);
        focar("titulo");
    }
    else if (a === "exemplo") {
        trocarViagem(exemplo(), "A viagem de exemplo foi aberta.", false);
    }
    else if (a === "baixar") {
        baixarArquivo(viagem);
        toast("Arquivo salvo na pasta de downloads.");
    }
    else if (a === "abrir") {
        $("#arquivo").click();
    }
    else if (a === "linkViagem") {
        copiarLinkViagem();
    }
}
// ---------- cliques ----------
document.addEventListener("click", (e) => {
    const el = e.target;
    const b = el.closest("button");
    if (b && !b.disabled) {
        if (b.dataset.a)
            return acao(b);
        if (b.dataset.dia !== undefined) {
            atual = Number(b.dataset.dia);
            render();
            $("#dia").scrollIntoView({ behavior: "smooth" });
        }
        if (b.dataset.f) {
            filtro = b.dataset.f;
            render();
        }
        if (b.dataset.mala !== undefined) {
            const item = viagem.mala[Number(b.dataset.mala)];
            naMala.has(item) ? naMala.delete(item) : naMala.add(item);
            salvarMala();
            renderMala();
        }
    }
    const c = el.closest(".cena");
    if (c)
        c.classList.toggle("tarde");
});
// ---------- digitação nos campos do modo edição ----------
document.addEventListener("input", (e) => {
    const el = e.target;
    const c = el.dataset && el.dataset.e;
    if (!c || el.tagName === "BUTTON")
        return;
    const [o, k] = separar(c);
    if (!o || typeof o !== "object" || !(k in o))
        return;
    o[k] = el.value;
    salvarViagem();
    renderCabecalho();
    renderAbas();
    const tit = document.querySelector("#dia .topo h2");
    if (c === "inicio" && tit) {
        const data = rotuloData(atual);
        tit.textContent = `Dia ${atual + 1}${data ? ` · ${data}` : ""}`;
    }
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.id === "novoItem") {
        e.preventDefault();
        porNaMala();
    }
});
// ---------- marcar parada como feita ----------
document.addEventListener("change", (e) => {
    const c = e.target;
    const id = c.dataset.id;
    if (!id)
        return;
    c.checked ? feitos.add(id) : feitos.delete(id);
    salvarFeitos();
    render();
    const dia = viagem.dias[atual];
    if (c.checked && diaCompleto(dia))
        festa();
});
document.addEventListener("toggle", (e) => {
    const det = e.target;
    const k = det.dataset && det.dataset.k;
    if (k)
        det.open ? abertos.add(k) : abertos.delete(k);
}, true);
// ---------- botões fixos da página ----------
$("#iniciar").onclick = () => fecharCapa(false);
$("#editarCapa").onclick = () => fecharCapa(true);
$("#editar").onclick = () => {
    editando = !editando;
    render();
    if (!editando)
        toast("Pronto! Tudo foi salvo neste navegador.");
};
$("#copiar").onclick = () => copiar(resumoWhatsApp());
$("#reset").onclick = (e) => {
    const b = e.currentTarget;
    if (!confirmar(b, "Tocar de novo para zerar"))
        return;
    feitos.clear();
    salvarFeitos();
    render();
};
if (podeUsarLink()) {
    $("#link").hidden = false;
    $("#link").onclick = () => copiar(location.href.split("#")[0] + "#p=" + [...somenteDaViagem([...feitos])].join("."));
}
$("#arquivo").onchange = async (e) => {
    const input = e.currentTarget;
    const arquivo = input.files && input.files[0];
    input.value = "";
    if (!arquivo)
        return;
    const nova = await lerArquivo(arquivo);
    if (nova)
        trocarViagem(nova, `Viagem “${nova.titulo || "sem nome"}” aberta.`, false);
    else
        toast("Não consegui ler esse arquivo. Escolha um .json salvo por este planner.");
};
// ---------- links recebidos: marcações (#p=) ou viagem inteira (#v=) ----------
async function lerLink() {
    const h = location.hash;
    const caixa = $("#receber");
    const fechar = () => {
        caixa.hidden = true;
        history.replaceState(null, "", location.pathname + location.search);
    };
    if (h.startsWith("#p=")) {
        const novo = somenteDaViagem(h.slice(3).split("."));
        caixa.innerHTML = `<p><b>Este link trouxe marcações da família.</b></p><div class="linha"><button id="sim" class="pri">Usar as do link</button><button id="nao">Manter as minhas</button></div>`;
        caixa.hidden = false;
        $("#sim").onclick = () => {
            feitos = novo;
            salvarFeitos();
            fechar();
            render();
        };
        $("#nao").onclick = fechar;
    }
    else if (h.startsWith("#v=")) {
        const nova = await decodificarViagem(h.slice(3));
        caixa.hidden = false;
        if (!nova) {
            caixa.innerHTML = `<p><b>Este link de viagem veio incompleto.</b> Peça para enviarem de novo.</p><div class="linha"><button id="nao">Fechar</button></div>`;
            $("#nao").onclick = fechar;
            return;
        }
        caixa.innerHTML = `<p><b>Este link traz a viagem “${esc(nova.titulo || "sem nome")}”.</b> Quer abrir no lugar da que está neste aparelho?</p><div class="linha"><button id="sim" class="pri">Abrir esta viagem</button><button id="nao">Manter a minha</button></div>`;
        $("#sim").onclick = () => {
            fechar();
            trocarViagem(nova, "Viagem do link aberta.", false);
        };
        $("#nao").onclick = fechar;
    }
}
// ---------- recados: balões de conversa no cabeçalho ----------
// O balão de baixo é onde se escreve. Enter confirma e cria um balão com o recado;
// tocar num recado mostra um xizinho para excluí-lo. Tudo fica no navegador.
const CHAVE_RECADOS = "recados-balao";
const CHAVE_RECADO_ANTIGO = "recado-balao-1";
const LIMITE_TEXTO = 140;
const LIMITE_RECADOS = 6;
function lerRecados() {
    try {
        const bruto = JSON.parse(localStorage.getItem(CHAVE_RECADOS) ?? "[]");
        if (!Array.isArray(bruto))
            return [];
        return bruto
            .filter((r) => r && typeof r.id === "string" && typeof r.texto === "string")
            .slice(0, LIMITE_RECADOS);
    }
    catch {
        return [];
    }
}
function salvarRecados(lista) {
    try {
        localStorage.setItem(CHAVE_RECADOS, JSON.stringify(lista));
    }
    catch {
        /* sem armazenamento: os recados funcionam, só não ficam guardados */
    }
}
function iniciarRecados() {
    const lista = document.querySelector("#recadosLista");
    const txt = document.querySelector("#balaoTxt");
    if (!lista || !txt)
        return;
    let recados = lerRecados();
    // o texto único da primeira versão vira o primeiro recado
    try {
        const antigo = (localStorage.getItem(CHAVE_RECADO_ANTIGO) ?? "").trim();
        if (antigo && recados.length === 0) {
            recados = [{ id: "antigo", texto: antigo.slice(0, LIMITE_TEXTO) }];
            salvarRecados(recados);
        }
        localStorage.removeItem(CHAVE_RECADO_ANTIGO);
    }
    catch {
        /* ignora */
    }
    let novoId = "";
    const desenhar = () => {
        lista.replaceChildren(...recados.map((r) => {
            const balao = document.createElement("div");
            balao.className = "balao msg" + (r.id === novoId ? " novo" : "");
            balao.dataset.id = r.id;
            balao.tabIndex = 0;
            const texto = document.createElement("span");
            texto.className = "msgTxt";
            texto.textContent = r.texto;
            const xis = document.createElement("button");
            xis.type = "button";
            xis.className = "xis";
            xis.setAttribute("aria-label", "Excluir recado");
            xis.textContent = "×";
            balao.append(texto, xis);
            return balao;
        }));
        const cheio = recados.length >= LIMITE_RECADOS;
        txt.dataset.vazio = cheio ? "Limite de recados: exclua um para escrever" : "Toque aqui e escreva um recado";
        txt.contentEditable = cheio ? "false" : "true";
    };
    const limparSelecao = () => {
        lista.querySelectorAll(".msg.sel").forEach((el) => el.classList.remove("sel"));
    };
    const alternar = (msg) => {
        const estava = msg.classList.contains("sel");
        limparSelecao();
        if (!estava)
            msg.classList.add("sel");
    };
    const confirmar = () => {
        const texto = (txt.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, LIMITE_TEXTO);
        if (!texto || recados.length >= LIMITE_RECADOS)
            return;
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        recados.push({ id, texto });
        novoId = id;
        salvarRecados(recados);
        txt.textContent = "";
        desenhar();
        txt.blur();
    };
    // clique num recado: mostra ou esconde o xizinho; clique no xis: exclui
    lista.addEventListener("click", (e) => {
        const alvo = e.target;
        const msg = alvo.closest(".msg");
        if (!msg)
            return;
        e.stopPropagation();
        if (alvo.closest(".xis")) {
            recados = recados.filter((r) => r.id !== msg.dataset.id);
            novoId = "";
            salvarRecados(recados);
            desenhar();
            return;
        }
        alternar(msg);
    });
    lista.addEventListener("keydown", (e) => {
        const alvo = e.target;
        if (alvo.classList.contains("msg") && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            alternar(alvo);
        }
        if (e.key === "Escape")
            limparSelecao();
    });
    // clicar em qualquer outro lugar esconde o xizinho
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".msg"))
            limparSelecao();
    });
    // escrita: limite de caracteres, texto puro e Enter para confirmar
    txt.addEventListener("input", () => {
        const texto = txt.textContent ?? "";
        if (texto.length > LIMITE_TEXTO) {
            txt.textContent = texto.slice(0, LIMITE_TEXTO);
            const sel = window.getSelection();
            if (sel) {
                sel.selectAllChildren(txt);
                sel.collapseToEnd();
            }
        }
    });
    txt.addEventListener("paste", (e) => {
        e.preventDefault();
        const puro = e.clipboardData?.getData("text/plain") ?? "";
        document.execCommand("insertText", false, puro.replace(/\s+/g, " "));
    });
    txt.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            confirmar();
        }
    });
    // teclados de celular que não mandam a tecla Enter
    txt.addEventListener("beforeinput", (e) => {
        if (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak") {
            e.preventDefault();
            confirmar();
        }
    });
    desenhar();
}
iniciarRecados();

// Início da página
render();
mostrarPagina();
lerLink();
window.addEventListener("hashchange", () => lerLink());
