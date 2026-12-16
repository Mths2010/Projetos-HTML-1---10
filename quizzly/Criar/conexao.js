// ===== CONEXÃO COM O SUPABASE =====
// A chave "publishable" é pública de propósito: a segurança vem das regras (RLS) do banco.
// NUNCA coloque aqui a chave "secret" nem a senha do banco.
const SUPABASE_URL = "https://sldzeidpxhzdelscqpwn.supabase.co";
const SUPABASE_KEY = "sb_publishable_enVWpEnVavWtI3CjmEreHQ_pAgDzpOH";

// "bd" = nosso acesso ao banco (o nome "supabase" já é usado pela biblioteca)
const bd = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// quem está logado agora (ou null)
async function usuarioAtual() {
  const { data } = await bd.auth.getSession();
  return data.session ? data.session.user : null;
}

async function cadastrar(email, senha) {
  const { data, error } = await bd.auth.signUp({ email, password: senha });
  if (error) throw error;
  return data; // data.session é null se o Supabase exigir confirmação por e-mail
}

async function entrar(email, senha) {
  const { data, error } = await bd.auth.signInWithPassword({ email, password: senha });
  if (error) throw error;
  return data.user;
}

async function sair() {
  await bd.auth.signOut();
}