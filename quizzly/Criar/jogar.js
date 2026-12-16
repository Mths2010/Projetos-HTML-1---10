let quiz = null;

const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");
const erro = document.getElementById("erro");
const tituloQuiz = document.getElementById("titulo-quiz");
const progresso = document.getElementById("progresso");
const pergunta = document.getElementById("pergunta");
const opcoes = document.getElementById("opcoes");
const btnProxima = document.getElementById("btn-proxima");
const placar = document.getElementById("placar");
const mensagemFinal = document.getElementById("mensagem-final");
const btnReiniciar = document.getElementById("btn-reiniciar");

let atual = 0;       // índice da pergunta na tela
let acertos = 0;
let respondeu = false; // impede responder duas vezes a mesma pergunta

function iniciar() {
  atual = 0;
  acertos = 0;
  telaResultado.hidden = true;
  telaQuiz.hidden = false;
  tituloQuiz.textContent = quiz.titulo;
  mostrarPergunta();
}

function mostrarPergunta() {
  respondeu = false;
  const p = quiz.perguntas[atual];
  const ultima = atual === quiz.perguntas.length - 1;

  progresso.textContent = `Pergunta ${atual + 1} de ${quiz.perguntas.length}`;
  pergunta.textContent = p.texto;
  btnProxima.hidden = true;
  btnProxima.textContent = ultima ? "Ver resultado" : "Próxima";

  opcoes.innerHTML = "";
  p.opcoes.forEach((texto, i) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "opcao-resposta";
    botao.textContent = texto;
    botao.dataset.indice = i;
    opcoes.appendChild(botao);
  });
}

// um só "ouvinte" para as 4 opções
opcoes.addEventListener("click", (e) => {
  const botao = e.target.closest(".opcao-resposta");
  if (!botao || respondeu) return;
  respondeu = true;

  const escolhida = Number(botao.dataset.indice);
  const correta = quiz.perguntas[atual].correta;
  if (escolhida === correta) acertos++;

  opcoes.querySelectorAll(".opcao-resposta").forEach((b) => {
    const i = Number(b.dataset.indice);
    b.disabled = true;
    if (i === correta) b.classList.add("certa");
    else if (i === escolhida) b.classList.add("errada");
  });

  btnProxima.hidden = false;
});

btnProxima.addEventListener("click", () => {
  atual++;
  if (atual < quiz.perguntas.length) mostrarPergunta();
  else mostrarResultado();
});

function mostrarResultado() {
  telaQuiz.hidden = true;
  telaResultado.hidden = false;

  const total = quiz.perguntas.length;
  const pct = Math.round((acertos / total) * 100);
  placar.textContent = `Você acertou ${acertos} de ${total} (${pct}%)`;

  if (pct === 100) mensagemFinal.textContent = "Perfeito! Você conhece muito bem!";
  else if (pct >= 70) mensagemFinal.textContent = "Mandou bem! Quase lá.";
  else if (pct >= 40) mensagemFinal.textContent = "Mais ou menos... dá pra melhorar!";
  else mensagemFinal.textContent = "Ih, precisa conhecer melhor! 😅";
}

btnReiniciar.addEventListener("click", iniciar);

async function carregar() {
  if (location.hash.startsWith("#q=")) {
    quiz = quizDoLink(location.hash.slice(3));      // veio de um link compartilhado
  } else {
    const id = new URLSearchParams(location.search).get("id");
    quiz = await buscarQuiz(id);                    // veio do "Meus quizzes"
  }

  if (!quiz) {
    erro.textContent = "Quiz não encontrado ou link inválido.";
    erro.hidden = false;
  } else {
    iniciar();
  }
}

carregar();