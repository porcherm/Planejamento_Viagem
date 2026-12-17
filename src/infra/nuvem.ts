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

interface Usuario {
  nome: string;
  email: string;
  foto: string;
}
interface Album {
  id: string;
  nome: string;
  capa: string;
  total: number;
  dono: boolean; // este álbum é meu (senão, foi compartilhado comigo)
  donoNome: string;
  membros: string[]; // e-mails com quem o álbum foi compartilhado
}
interface Foto {
  id: string;
  mini: string;
}
interface FotoPronta {
  dados: string;
  mini: string;
  largura: number;
  altura: number;
}
interface Nuvem {
  auth: Qualquer;
  db: Qualquer;
  fa: Qualquer; // módulo firebase-auth
  fs: Qualquer; // módulo firebase-firestore
}

// O SDK só é baixado quando a página Álbum é aberta.
const importarModulo = (u: string): Promise<Qualquer> => {
  const carregar = (window as Qualquer).importarSdk;
  if (typeof carregar !== "function") return Promise.reject(new TypeError("Não consegui carregar a Firebase (módulo ausente)."));
  return carregar(u);
};
let conexao: Promise<Nuvem> | null = null;

function conectar(): Promise<Nuvem> {
  if (conexao) return conexao;
  const p = (async () => {
    const [fapp, fa, fs] = await Promise.all(
      ["firebase-app", "firebase-auth", "firebase-firestore"].map((m) => importarModulo(SDK_FIREBASE + m + ".js"))
    );
    const app = fapp.initializeApp(FIREBASE_CONFIG);
    return { auth: fa.getAuth(app), db: fs.getFirestore(app), fa, fs };
  })();
  conexao = p;
  p.catch(() => (conexao = null));
  return p;
}

// ---------- conta ----------
async function observarUsuario(aoMudar: (u: Usuario | null) => void): Promise<void> {
  const n = await conectar();
  n.fa.onAuthStateChanged(n.auth, (u: Qualquer) =>
    aoMudar(u ? { nome: u.displayName || "", email: (u.email || "").toLowerCase(), foto: u.photoURL || "" } : null)
  );
}

async function entrarComGoogle(): Promise<void> {
  const n = await conectar();
  const provedor = new n.fa.GoogleAuthProvider();
  provedor.setCustomParameters({ prompt: "select_account" });
  try {
    await n.fa.signInWithPopup(n.auth, provedor);
  } catch (e: Qualquer) {
    // Sem janela (bloqueador de pop-up, alguns celulares): vai pela página inteira.
    if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
      await n.fa.signInWithRedirect(n.auth, provedor);
    } else throw e;
  }
}

async function sairDaConta(): Promise<void> {
  const n = await conectar();
  await n.fa.signOut(n.auth);
}

// Identificador da conta que está usando o álbum: cada pessoa só enxerga o que criou.
async function emailAtual(): Promise<string> {
  const n = await conectar();
  return ((n.auth.currentUser && n.auth.currentUser.email) || "").toLowerCase();
}

async function contaAtual(): Promise<string> {
  const n = await conectar();
  return (n.auth.currentUser && n.auth.currentUser.uid) || "";
}

// ---------- álbuns ----------
const IMAGEM_VALIDA = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const imagemOk = (s: unknown): s is string => typeof s === "string" && IMAGEM_VALIDA.test(s);

// Junta os álbuns que criei com os que foram compartilhados comigo (duas consultas).
async function observarAlbuns(aoMudar: (l: Album[]) => void, aoFalhar: (e: unknown) => void): Promise<() => void> {
  const n = await conectar();
  const uid = await contaAtual();
  const email = await emailAtual();
  const colecao = n.fs.collection(n.db, "albuns");
  const partes: Map<string, Qualquer>[] = [new Map(), new Map()];
  const emitir = (): void => {
    const todos = new Map<string, Qualquer>([...partes[0], ...partes[1]]);
    // Mais novos primeiro; um álbum recém-criado ainda sem data do servidor vem no topo.
    const quando = (x: Qualquer) => (x.criadoEm && x.criadoEm.toMillis ? x.criadoEm.toMillis() : Infinity);
    const itens = [...todos].sort((a, b) => quando(b[1]) - quando(a[1]));
    aoMudar(
      itens.map(([id, x]) => ({
        id,
        nome: comoTexto(x.nome) || "Sem nome",
        capa: imagemOk(x.capa) ? x.capa : "",
        total: Number(x.total) || 0,
        dono: x.criadoPor === uid,
        donoNome: comoTexto(x.donoNome),
        membros: Array.isArray(x.membros) ? x.membros.filter((m: unknown): m is string => typeof m === "string") : [],
      }))
    );
  };
  const ouvir = (q: Qualquer, i: number): (() => void) =>
    n.fs.onSnapshot(
      q,
      (snap: Qualquer) => {
        partes[i] = new Map(snap.docs.map((d: Qualquer) => [d.id, d.data()]));
        emitir();
      },
      aoFalhar
    );
  const parar = [
    ouvir(n.fs.query(colecao, n.fs.where("criadoPor", "==", uid)), 0),
    ouvir(n.fs.query(colecao, n.fs.where("membros", "array-contains", email)), 1),
  ];
  return () => parar.forEach((p) => p());
}

async function criarAlbum(nome: string): Promise<string> {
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

async function renomearAlbum(id: string, nome: string): Promise<void> {
  const n = await conectar();
  await n.fs.updateDoc(n.fs.doc(n.db, "albuns", id), { nome });
}

// Só o dono muda a lista de e-mails que enxergam o álbum.
async function compartilharAlbum(id: string, membros: string[]): Promise<void> {
  const n = await conectar();
  await n.fs.updateDoc(n.fs.doc(n.db, "albuns", id), { membros });
}

// Apaga as fotos (miniaturas e originais) e depois o álbum.
async function apagarAlbum(id: string): Promise<void> {
  const n = await conectar();
  const refs: Qualquer[] = [];
  for (const sub of ["fotos", "originais"]) {
    const snap = await n.fs.getDocs(n.fs.collection(n.db, "albuns", id, sub));
    snap.docs.forEach((d: Qualquer) => refs.push(d.ref));
  }
  for (let i = 0; i < refs.length; i += 400) {
    const lote = n.fs.writeBatch(n.db);
    refs.slice(i, i + 400).forEach((r) => lote.delete(r));
    await lote.commit();
  }
  await n.fs.deleteDoc(n.fs.doc(n.db, "albuns", id));
}

// ---------- fotos ----------
async function observarFotos(album: string, aoMudar: (l: Foto[]) => void, aoFalhar: (e: unknown) => void): Promise<() => void> {
  const n = await conectar();
  const q = n.fs.query(n.fs.collection(n.db, "albuns", album, "fotos"), n.fs.orderBy("criadoEm", "asc"));
  return n.fs.onSnapshot(
    q,
    (snap: Qualquer) =>
      aoMudar(
        snap.docs
          .map((d: Qualquer) => ({ id: d.id, mini: d.data().mini }))
          .filter((f: Qualquer) => imagemOk(f.mini))
      ),
    aoFalhar
  );
}

// Miniatura e original ficam em documentos separados: a grade só baixa as miniaturas.
async function adicionarFoto(album: string, foto: FotoPronta, virarCapa: boolean): Promise<void> {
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

async function pegarOriginal(album: string, foto: string): Promise<string> {
  const n = await conectar();
  const d = await n.fs.getDoc(n.fs.doc(n.db, "albuns", album, "originais", foto));
  const dados = d.exists() ? d.data().dados : "";
  return imagemOk(dados) ? dados : "";
}

async function apagarFoto(album: string, foto: string, novaCapa: string | null): Promise<void> {
  const n = await conectar();
  const lote = n.fs.writeBatch(n.db);
  lote.delete(n.fs.doc(n.db, "albuns", album, "fotos", foto));
  lote.delete(n.fs.doc(n.db, "albuns", album, "originais", foto));
  lote.update(n.fs.doc(n.db, "albuns", album), { total: n.fs.increment(-1), ...(novaCapa !== null ? { capa: novaCapa } : {}) });
  await lote.commit();
}

// ---------- mensagens de erro em português ----------
function mensagemDeErro(e: unknown): string {
  const codigo = e && typeof e === "object" && "code" in e ? String((e as Qualquer).code) : "";
  if (codigo === "auth/popup-closed-by-user" || codigo === "auth/cancelled-popup-request") return "";
  if (codigo === "permission-denied") return "Sem permissão para isso. Só quem criou o álbum pode fazer esta alteração.";
  if (codigo === "unavailable" || codigo === "auth/network-request-failed") return "Sem conexão com a internet. Tente de novo.";
  if (codigo === "auth/unauthorized-domain") return "Este endereço não está autorizado a fazer login. Use o site planejamento-viagem-app.web.app.";
  if (codigo === "auth/configuration-not-found" || codigo === "auth/operation-not-allowed")
    return "O login com Google ainda não foi ativado na Firebase.";
  if (codigo === "resource-exhausted") return "O limite gratuito da Firebase de hoje acabou. Tente amanhã.";
  if (e instanceof TypeError && /import|fetch|module/i.test(e.message)) return "Não consegui carregar a Firebase. Confira a internet.";
  return "Algo deu errado" + (e instanceof Error && e.message ? `: ${e.message}` : ".");
}
