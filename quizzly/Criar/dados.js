// ===== CAMADA DE DADOS =====
// Único arquivo que sabe ONDE os quizzes ficam (hoje: localStorage).
// As funções são async de propósito: com backend, buscar dados leva tempo,
// e assim as páginas já estão prontas para esperar (await).

const CHAVE_QUIZZES = "quizzes";

// minúsculas + sem acento, para a busca ignorar "Poção" vs "pocao"
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

// ---- uso interno deste arquivo ----
function lerQuizzes() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_QUIZZES) || "[]");
  } catch {
    return []; // se o texto salvo estiver corrompido, não quebra o site
  }
}

function gravarQuizzes(quizzes) {
  localStorage.setItem(CHAVE_QUIZZES, JSON.stringify(quizzes));
}

// ---- o que as páginas usam ----
async function listarQuizzes() {
  return lerQuizzes().sort((a, b) => b.criadoEm - a.criadoEm);
}

async function buscarQuiz(id) {
  return lerQuizzes().find((quiz) => quiz.id === id) || null;
}

async function pesquisarQuizzes(termo) {
  const alvo = normalizarTexto(termo);
  const todos = await listarQuizzes();
  return todos.filter((quiz) => normalizarTexto(quiz.titulo).includes(alvo));
}

async function salvarQuiz(quiz) {
  const quizzes = lerQuizzes();
  quizzes.push(quiz);
  gravarQuizzes(quizzes);
}

async function apagarQuiz(id) {
  gravarQuizzes(lerQuizzes().filter((quiz) => quiz.id !== id));
}

// ===== COMPARTILHAMENTO POR LINK =====
// O quiz vira texto (JSON), depois bytes UTF-8 e depois base64 "seguro para URL".
// Esse texto vai depois do # do endereço, então nem chega a ser enviado a um servidor.

function codificarQuiz(quiz) {
  const dados = { titulo: quiz.titulo, perguntas: quiz.perguntas };
  const bytes = new TextEncoder().encode(JSON.stringify(dados));

  let binario = "";
  bytes.forEach((b) => (binario += String.fromCharCode(b)));

  return btoa(binario)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function decodificarQuiz(codigo) {
  const base64 = codigo.replace(/-/g, "+").replace(/_/g, "/");
  const binario = atob(base64);
  const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

// Qualquer pessoa pode editar um link na mão, então NUNCA confie no que vem dele:
// confira se tem o formato esperado antes de usar.
function quizValido(q) {
  return Boolean(
    q &&
    typeof q.titulo === "string" &&
    Array.isArray(q.perguntas) &&
    q.perguntas.length > 0 &&
    q.perguntas.length <= 50 &&
    q.perguntas.every((p) =>
      p &&
      typeof p.texto === "string" &&
      Array.isArray(p.opcoes) &&
      p.opcoes.length === 4 &&
      p.opcoes.every((o) => typeof o === "string") &&
      Number.isInteger(p.correta) &&
      p.correta >= 0 &&
      p.correta < 4
    )
  );
}

// link completo para jogar (a página que chama precisa estar na mesma pasta do jogar.html)
function gerarLinkQuiz(quiz) {
  return new URL(`jogar.html#q=${codificarQuiz(quiz)}`, location.href).href;
}

// devolve o quiz que veio no link, ou null se o link estiver quebrado ou inválido
function quizDoLink(codigo) {
  try {
    const dados = decodificarQuiz(codigo);
    if (!quizValido(dados)) return null;
    return { id: "link", titulo: dados.titulo, perguntas: dados.perguntas };
  } catch {
    return null;
  }
}