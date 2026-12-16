const lista = document.getElementById("lista-quizzes");
const campoBusca = document.getElementById("busca");
const titulo = document.getElementById("titulo-pesquisa");
const resumo = document.getElementById("resumo");

function plural(n, singular, pluralTexto) {
  return n === 1 ? `1 ${singular}` : `${n} ${pluralTexto}`;
}

function mensagem(texto) {
  const vazio = document.createElement("li");
  vazio.className = "vazio";
  vazio.textContent = texto;
  lista.appendChild(vazio);
}

function criarCartao(quiz) {
  const item = document.createElement("li");
  item.className = "cartao";

  const nome = document.createElement("h3");
  nome.textContent = quiz.titulo;

  const info = document.createElement("p");
  const data = new Date(quiz.criadoEm).toLocaleDateString("pt-BR");
  info.textContent = `${plural(quiz.perguntas.length, "Pergunta", "Perguntas")} · Criado em ${data}`;

  const jogar = document.createElement("a");
  jogar.href = `jogar.html?id=${encodeURIComponent(quiz.id)}`;
  jogar.className = "btn-jogar";
  jogar.textContent = "Jogar";

  const acoes = document.createElement("div");
  acoes.className = "acoes";
  acoes.append(jogar);

  item.append(nome, info, acoes);
  return item;
}

async function pesquisar() {
  const termo = (new URLSearchParams(location.search).get("q") || "").trim();
  campoBusca.value = termo;

  if (termo === "") {
    mensagem("Digite o nome de um quiz na barra de pesquisa.");
    return;
  }

  titulo.textContent = `Resultados para “${termo}”`;

  let achados;
  try {
    achados = await pesquisarQuizzes(termo);
  } catch (erro) {
    mensagem("Não foi possível pesquisar: " + erro.message);
    return;
  }

  if (achados.length === 0) {
    mensagem("Nenhum quiz encontrado. Tente outro nome.");
  } else {
    achados.forEach((quiz) => lista.appendChild(criarCartao(quiz)));
  }
}

pesquisar();