const form = document.getElementById("form-quiz");
const lista = document.getElementById("lista-perguntas");
const modelo = document.getElementById("modelo-pergunta");
const btnNova = document.getElementById("btn-nova");
const mensagem = document.getElementById("mensagem");

let contador = 0; // dá um nome único ao grupo de rádios de cada pergunta

function adicionarPergunta() {
  contador++;
  const copia = modelo.content.cloneNode(true);

  // Radios com o MESMO name formam um grupo (só um marcado).
  // Cada pergunta precisa do seu próprio grupo.
  copia.querySelectorAll(".opcao-correta").forEach((radio, i) => {
    radio.name = `correta-${contador}`;
    radio.value = i; // 0 = A, 1 = B, 2 = C, 3 = D
  });

  lista.appendChild(copia);
  renumerar();
}

function renumerar() {
  lista.querySelectorAll(".pergunta").forEach((pergunta, i) => {
    pergunta.querySelector(".pergunta-titulo").textContent = `Pergunta ${i + 1}`;
  });
}

btnNova.addEventListener("click", adicionarPergunta);

// Um único "ouvinte" na lista cuida de TODOS os botões "Remover",
// inclusive dos criados depois (isso se chama delegação de eventos).
lista.addEventListener("click", (e) => {
  const botao = e.target.closest(".btn-remover");
  if (!botao) return;
  if (lista.children.length === 1) return; // mantém pelo menos 1
  botao.closest(".pergunta").remove();
  renumerar();
});

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // impede a página de recarregar

  const perguntas = [...lista.querySelectorAll(".pergunta")].map((p) => ({
    texto: p.querySelector(".pergunta-texto").value.trim(),
    opcoes: [...p.querySelectorAll(".opcao-texto")].map((c) => c.value.trim()),
    correta: Number(p.querySelector(".opcao-correta:checked").value),
  }));

  const quiz = {
    id: Date.now().toString(36),
    titulo: document.getElementById("titulo").value.trim(),
    perguntas,
    criadoEm: Date.now(),
  };

  try {
    await salvarQuiz(quiz);
  } catch (erro) {
    mensagem.textContent = "Não foi possível salvar: " + erro.message;
    return; // para aqui e não limpa o formulário
  }
});

adicionarPergunta(); // começa com uma pergunta na tela

async function avisarSeNaoLogado() {
  if (await usuarioAtual()) return;

  mensagem.textContent = "Você precisa estar logado para salvar quizzes. ";
  const link = document.createElement("a");
  link.href = "login.html";
  link.textContent = "Entrar ou criar conta";
  mensagem.appendChild(link);
}

avisarSeNaoLogado();