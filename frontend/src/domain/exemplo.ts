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

function exemplo(): Viagem {
  return normalizar(EXEMPLO_DADOS);
}
