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

    const acoes = document.createElement("div");
    acoes.className = "acoes";
    acoes.append(jogar, apagar);

    item.append(titulo, info, acoes);
    lista.appendChild(item);
  });
}

lista.addEventListener("click", async (e) => {
  const botao = e.target.closest(".btn-apagar");
  if (!botao) return;
  if (!confirm("Apagar este quiz?")) return;

  await apagarQuiz(botao.dataset.id);
  mostrar();
});

mostrar();