const lista = document.getElementById("lista-quizzes");

function plural(n, singular, pluralTexto) {
  return n === 1 ? `1 ${singular}` : `${n} ${pluralTexto}`;
}

async function mostrar() {
  const quizzes = await listarQuizzes();
  lista.innerHTML = "";

  if (quizzes.length === 0) {
    const vazio = document.createElement("li");
    vazio.className = "vazio";
    vazio.textContent = "Você ainda não criou nenhum quiz.";
    lista.appendChild(vazio);
    return;
  }

  quizzes.forEach((quiz) => {
    const item = document.createElement("li");
    item.className = "cartao";

    const titulo = document.createElement("h3");
    titulo.textContent = quiz.titulo;

    const info = document.createElement("p");
    const data = new Date(quiz.criadoEm).toLocaleDateString("pt-BR");
    info.textContent = `${plural(quiz.perguntas.length, "Pergunta", "Perguntas")} · Criado em ${data}`;

    const apagar = document.createElement("button");
    apagar.type = "button";
    apagar.className = "btn-apagar";
    apagar.textContent = "Apagar";
    apagar.dataset.id = quiz.id;

    const jogar = document.createElement("a");
    jogar.href = `jogar.html?id=${encodeURIComponent(quiz.id)}`;
    jogar.className = "btn-jogar";
    jogar.textContent = "Jogar";

    const compartilhar = document.createElement("button");
    compartilhar.type = "button";
    compartilhar.className = "btn-compartilhar";
    compartilhar.textContent = "Compartilhar";
    compartilhar.dataset.id = quiz.id;

    const acoes = document.createElement("div");
    acoes.className = "acoes";
    acoes.append(jogar, compartilhar, apagar);

    item.append(titulo, info, acoes);
    lista.appendChild(item);
  });
}

async function compartilharQuiz(botao) {
  const quiz = await buscarQuiz(botao.dataset.id);
  if (!quiz) return;

  const link = gerarLinkQuiz(quiz);

  try {
    await navigator.clipboard.writeText(link);
  } catch {
    prompt("Copie o link do quiz:", link); // plano B se a cópia automática falhar
    return;
  }

  botao.textContent = "Link copiado!";
  setTimeout(() => (botao.textContent = "Compartilhar"), 2000);
}

lista.addEventListener("click", async (e) => {
  const botaoCompartilhar = e.target.closest(".btn-compartilhar");   // ← novo
  if (botaoCompartilhar) {                                           // ← novo
    compartilharQuiz(botaoCompartilhar);                             // ← novo
    return;                                                          // ← novo
  }                                                                  // ← novo

  const botao = e.target.closest(".btn-apagar");   // ← daqui pra baixo
  if (!botao) return;                              //   é o que você
  if (!confirm("Apagar este quiz?")) return;       //   já tinha,
                                                   //   igual
  await apagarQuiz(botao.dataset.id);
  mostrar();
});

mostrar();