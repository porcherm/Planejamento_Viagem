// Roteiro Carneiros, Maragogi e Santo Aleixo
// Código-fonte em TypeScript. Gera o app.js com: tsc
interface Restaurante { n: string; p: string; o: string }
interface Parada { id: string; h: string; t: string; m: string; k: string; x?: string; q?: string; r?: Restaurante[] }
type Trecho = [de: string, para: string, distancia: string];
interface Dia { d: string; s: string; top?: string; nome: string; mare: string; total: string; paradas: Parada[]; trechos: Trecho[] }
type Filtro = "todas" | "pendentes" | "feitas";
