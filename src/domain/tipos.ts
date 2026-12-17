// Planner de viagem: formato dos dados que a pessoa edita na tela.
// Código-fonte em TypeScript. Gera o frontend/js/app.js com: npm run build

interface Restaurante {
  nome: string;
  onde: string;
  pedir: string;
}

interface Parada {
  id: string;
  hora: string;
  titulo: string;
  tipo: string;
  distancia: string;
  descricao: string;
  mapa: string; // texto buscado no Google Maps
  restaurantes: Restaurante[];
}

interface Trecho {
  de: string;
  para: string;
  distancia: string;
}

interface Dia {
  titulo: string;
  destaque: string; // selo opcional, ex.: "Passeio 1"
  nota: string;
  mareBaixa: string; // "HH:MM" ou vazio
  total: string;
  paradas: Parada[];
  trechos: Trecho[];
}

type EstiloRef = "" | "base" | "faixa";

interface Referencia {
  titulo: string;
  texto: string;
  estilo: EstiloRef;
}

interface Viagem {
  versao: 1;
  titulo: string;
  boasVindas: string;
  inicio: string; // "AAAA-MM-DD" do primeiro dia, ou vazio
  grupo: string;
  base: string;
  dias: Dia[];
  mala: string[];
  mapaNota: string;
  referencias: Referencia[];
}

type Filtro = "todas" | "pendentes" | "feitas";
