const lista = document.getElementById("lista-quizzes");

function plural(n, singular, pluralTexto) {
  return n === 1 ? `1 ${singular}` : `${n} ${pluralTexto}`;
}

function mostrarAviso(texto, comLinkLogin = false) {
  lista.innerHTML = "";
  const aviso = document.createElement("li");
  aviso.className = "vazio";
  aviso.textContent = texto + " ";

  if (comLinkLogin) {
    const link = document.createElement("a");
    link.href = "login.html";
    link.textContent = "Entrar ou criar conta";
    aviso.appendChild(link);
  }
  lista.appendChild(aviso);
}

async function mostrar() {
  let quizzes;
  try {
    quizzes = await listarMeusQuizzes();
  } catch (erro) {
    mostrarAviso("Não foi possível carregar seus quizzes: " + erro.message);
    return;
  }

  if (quizzes === null) {
    mostrarAviso("Entre na sua conta para ver os seus quizzes.", true);
    return;
  }
  if (quizzes.length === 0) {
    mostrarAviso("Você ainda não criou nenhum quiz.");
    return;
  }

  lista.innerHTML = "";
  quizzes.forEach((quiz) => {
    const item = document.createElement("li");
    item.className = "cartao";

    const titulo = document.createElement("h3");
    titulo.textContent = quiz.titulo;

    const info = document.createElement("p");
    const data = new Date(quiz.criadoEm).toLocaleDateString("pt-BR");
    info.textContent = `${plural(quiz.perguntas.length, "Pergunta", "Perguntas")} · Criado em ${data}`;

    const jogar = document.createElement("a");
    jogar.href = `jogar.html?id=${encodeURIComponent(quiz.id)}`;
    jogar.className = "btn-jogar";
    jogar.textContent = "Jogar";

    const compartilhar = document.createElement("button");
    compartilhar.type = "button";
    compartilhar.className = "btn-compartilhar";
    compartilhar.textContent = "Compartilhar";
    compartilhar.dataset.id = quiz.id;

    const apagar = document.createElement("button");
    apagar.type = "button";
    apagar.className = "btn-apagar";
    apagar.textContent = "Apagar";
    apagar.dataset.id = quiz.id;

    const acoes = document.createElement("div");
    acoes.className = "acoes";
    acoes.append(jogar, compartilhar, apagar);

    item.append(titulo, info, acoes);
    lista.appendChild(item);
  });
}

async function compartilharQuiz(botao) {
  const link = gerarLinkQuiz({ id: botao.dataset.id });

  try {
    await navigator.clipboard.writeText(link);
  } catch {
    prompt("Copie o link do quiz:", link);
    return;
  }

  botao.textContent = "Link copiado!";
  setTimeout(() => (botao.textContent = "Compartilhar"), 2000);
}

lista.addEventListener("click", async (e) => {
  const botaoCompartilhar = e.target.closest(".btn-compartilhar");
  if (botaoCompartilhar) {
    compartilharQuiz(botaoCompartilhar);
    return;
  }

  const botao = e.target.closest(".btn-apagar");
  if (!botao) return;
  if (!confirm("Apagar este quiz?")) return;

  try {
    await apagarQuiz(botao.dataset.id);
  } catch (erro) {
    alert("Não foi possível apagar: " + erro.message);
    return;
  }
  mostrar();
});

mostrar();