// ===== CAMADA DE DADOS (agora com Supabase) =====
// Depende do conexao.js (que cria o "bd" e o "usuarioAtual").
// As outras páginas continuam chamando as mesmas funções de antes.

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

// converte uma linha do banco para o formato que as páginas já usam
function paraQuiz(linha) {
  return {
    id: linha.id,
    titulo: linha.titulo,
    perguntas: linha.perguntas,
    criadoEm: new Date(linha.criado_em).getTime(),
  };
}

// quizzes de quem está logado; devolve null se ninguém estiver logado
async function listarMeusQuizzes() {
  const usuario = await usuarioAtual();
  if (!usuario) return null;

  const { data, error } = await bd
    .from("quizzes")
    .select("*")
    .eq("dono_id", usuario.id)
    .order("criado_em", { ascending: false });

  if (error) throw error;
  return data.map(paraQuiz);
}

// qualquer pessoa pode abrir um quiz pelo id (é o que faz o link funcionar)
async function buscarQuiz(id) {
  const { data, error } = await bd
    .from("quizzes")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) return null; // id inválido também cai aqui
  return data ? paraQuiz(data) : null;
}

// pesquisa entre os quizzes de todo mundo (ignora acento e maiúscula)
// por enquanto olha os 500 mais recentes; com muitos quizzes, a busca passa para o banco
async function pesquisarQuizzes(termo) {
  const { data, error } = await bd
    .from("quizzes")
    .select("*")
    .order("criado_em", { ascending: false })
    .limit(500);

  if (error) throw error;

  const alvo = normalizarTexto(termo);
  return data.map(paraQuiz).filter((quiz) => normalizarTexto(quiz.titulo).includes(alvo));
}

// o dono (dono_id) é preenchido pelo próprio banco com o usuário logado
async function salvarQuiz(quiz) {
  const usuario = await usuarioAtual();
  if (!usuario) throw new Error("Você precisa entrar na sua conta para salvar um quiz.");

  const { error } = await bd
    .from("quizzes")
    .insert({ titulo: quiz.titulo, perguntas: quiz.perguntas });

  if (error) throw error;
}

// as regras (RLS) garantem que só o dono consegue apagar
async function apagarQuiz(id) {
  const { error } = await bd.from("quizzes").delete().eq("id", id);
  if (error) throw error;
}

// link curto: só o id; o quiz em si vem do banco
function gerarLinkQuiz(quiz) {
  return new URL(`jogar.html?id=${encodeURIComponent(quiz.id)}`, location.href).href;
}

// ===== RANKING =====
async function salvarResultado(quizId, apelido, acertos, total) {
  const { error } = await bd
    .from("resultados")
    .insert({ quiz_id: quizId, apelido, acertos, total });

  if (error) throw error;
}

// melhor nota de cada apelido, do primeiro ao último colocado
async function listarRanking(quizId) {
  const { data, error } = await bd
    .from("resultados")
    .select("apelido, acertos, total, criado_em")
    .eq("quiz_id", quizId)
    .order("acertos", { ascending: false })   // maior nota primeiro
    .order("criado_em", { ascending: true })  // empate: quem fez antes
    .limit(500);

  if (error) throw error;

  // como já está ordenado, a primeira vez que um apelido aparece é a melhor nota dele
  const melhores = new Map();
  for (const resultado of data) {
    const chave = normalizarTexto(resultado.apelido.trim());
    if (!melhores.has(chave)) melhores.set(chave, resultado);
  }
  return [...melhores.values()];
}