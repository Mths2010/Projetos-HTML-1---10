let quiz = null;
let apelido = "";

const telaApelido = document.getElementById("tela-apelido");
const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");
const erro = document.getElementById("erro");
const tituloApelido = document.getElementById("titulo-apelido");
const formApelido = document.getElementById("form-apelido");
const campoApelido = document.getElementById("apelido");
const tituloQuiz = document.getElementById("titulo-quiz");
const progresso = document.getElementById("progresso");
const pergunta = document.getElementById("pergunta");
const opcoes = document.getElementById("opcoes");
const btnProxima = document.getElementById("btn-proxima");
const placar = document.getElementById("placar");
const mensagemFinal = document.getElementById("mensagem-final");
const posicao = document.getElementById("posicao");
const rankingLista = document.getElementById("ranking");
const btnReiniciar = document.getElementById("btn-reiniciar");

let atual = 0;
let acertos = 0;
let respondeu = false;

// mostra só uma das três telas
function mostrarTela(tela) {
  [telaApelido, telaQuiz, telaResultado].forEach((t) => (t.hidden = t !== tela));
}

// ---------- apelido ----------
function pedirApelido() {
  tituloApelido.textContent = quiz.titulo;
  try {
    campoApelido.value = localStorage.getItem("apelido") || ""; // lembra o último usado
  } catch {}
  mostrarTela(telaApelido);
  campoApelido.focus();
}

formApelido.addEventListener("submit", (e) => {
  e.preventDefault();
  apelido = campoApelido.value.trim();
  if (!apelido) return;

  try {
    localStorage.setItem("apelido", apelido);
  } catch {}
  iniciar();
});

// ---------- jogo ----------
function iniciar() {
  atual = 0;
  acertos = 0;
  mostrarTela(telaQuiz);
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

// ---------- resultado e ranking ----------
function desenharRanking(ranking) {
  rankingLista.innerHTML = "";
  const meuNome = normalizarTexto(apelido);
  const minhaPosicao = ranking.findIndex(
    (r) => normalizarTexto(r.apelido.trim()) === meuNome
  );

  ranking.slice(0, 10).forEach((r, i) => {
    const item = document.createElement("li");
    if (i === minhaPosicao) item.className = "voce";

    const pos = document.createElement("span");
    pos.textContent = `${i + 1}º`;
    const nome = document.createElement("span");
    nome.textContent = r.apelido;
    const nota = document.createElement("span");
    nota.textContent = `${r.acertos}/${r.total}`;

    item.append(pos, nome, nota);
    rankingLista.appendChild(item);
  });

  posicao.textContent = minhaPosicao >= 0
    ? `Você está em ${minhaPosicao + 1}º lugar de ${ranking.length}.`
    : "";
}

async function mostrarResultado() {
  mostrarTela(telaResultado);

  const total = quiz.perguntas.length;
  const pct = Math.round((acertos / total) * 100);
  placar.textContent = `Você acertou ${acertos} de ${total} (${pct}%)`;

  if (pct === 100) mensagemFinal.textContent = "Perfeito! Você conhece muito bem!";
  else if (pct >= 70) mensagemFinal.textContent = "Mandou bem! Quase lá.";
  else if (pct >= 40) mensagemFinal.textContent = "Mais ou menos... dá pra melhorar!";
  else mensagemFinal.textContent = "Ih, precisa conhecer melhor! 😅";

  rankingLista.innerHTML = "";
  posicao.textContent = "Salvando sua nota...";

  try {
    await salvarResultado(quiz.id, apelido, acertos, total);
    desenharRanking(await listarRanking(quiz.id));
  } catch (e) {
    posicao.textContent = "Não foi possível salvar sua nota no ranking: " + e.message;
  }
}

btnReiniciar.addEventListener("click", iniciar);

// ---------- começa aqui ----------
async function carregar() {
  const id = new URLSearchParams(location.search).get("id");
  quiz = await buscarQuiz(id);

  if (!quiz) {
    erro.textContent = "Quiz não encontrado ou link inválido.";
    erro.hidden = false;
  } else {
    pedirApelido();
  }
}

carregar();