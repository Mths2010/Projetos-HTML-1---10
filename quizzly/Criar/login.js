const formLogin = document.getElementById("form-login");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const btnCadastrar = document.getElementById("btn-cadastrar");
const btnSair = document.getElementById("btn-sair");
const areaForm = document.getElementById("area-form");
const areaLogado = document.getElementById("area-logado");
const emailLogado = document.getElementById("email-logado");
const aviso = document.getElementById("aviso");

// mensagens do Supabase vêm em inglês; aqui traduzimos as mais comuns
function traduzirErro(erro) {
  const msg = (erro.message || "").toLowerCase();
  if (msg.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (msg.includes("already registered")) return 'Esse e-mail já tem conta. Use "Entrar".';
  if (msg.includes("at least 6")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (msg.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar (veja a caixa de entrada).";
  if (msg.includes("rate limit")) return "Muitas tentativas. Espere um pouco e tente de novo.";
  return "Algo deu errado: " + erro.message;
}

async function mostrarEstado() {
  const usuario = await usuarioAtual();
  areaForm.hidden = Boolean(usuario);
  areaLogado.hidden = !usuario;
  if (usuario) emailLogado.textContent = usuario.email;
}

formLogin.addEventListener("submit", async (e) => {
  e.preventDefault();
  aviso.textContent = "Entrando...";
  try {
    await entrar(campoEmail.value.trim(), campoSenha.value);
    location.href = "meus.html";
  } catch (erro) {
    aviso.textContent = traduzirErro(erro);
  }
});

btnCadastrar.addEventListener("click", async () => {
  if (!formLogin.reportValidity()) return; // confere e-mail e senha antes
  aviso.textContent = "Criando conta...";
  try {
    const dados = await cadastrar(campoEmail.value.trim(), campoSenha.value);
    if (dados.session) {
      location.href = "meus.html";
    } else {
      aviso.textContent = "Conta criada! Confirme seu e-mail para poder entrar.";
    }
  } catch (erro) {
    aviso.textContent = traduzirErro(erro);
  }
});

btnSair.addEventListener("click", async () => {
  await sair();
  aviso.textContent = "Você saiu.";
  mostrarEstado();
});

mostrarEstado();