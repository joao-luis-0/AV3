// ================================================
// SHARED.JS — funções compartilhadas entre páginas
// ================================================

// TOKEN JWT
function getToken() {
  return localStorage.getItem('token');
}

function getUsuario() {
  const u = localStorage.getItem('usuario');
  return u ? JSON.parse(u) : null;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  window.location.href = '/';
}

// Verifica se está logado, senão redireciona para login
function requireAuth() {
  if (!getToken()) {
    window.location.href = '/';
  }
}

// Mostra nome do usuário na sidebar
function renderUsuario() {
  const usuario = getUsuario();
  const els = document.querySelectorAll('.sidebar-user-nome');
  els.forEach(el => {
    el.textContent = usuario ? usuario.nome.toUpperCase() : 'USUÁRIO';
  });
}

// FETCH autenticado — envia token em todas as requisições
async function apiFetch(url, options = {}) {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const res = await fetch(url, { ...options, headers });

  if (res.status === 401) {
    logout();
    return null;
  }

  return res;
}

// TOAST
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}