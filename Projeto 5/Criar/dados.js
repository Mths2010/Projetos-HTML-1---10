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