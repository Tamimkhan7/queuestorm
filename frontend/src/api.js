const BASE = import.meta.env.VITE_API_URL || '';

function getToken() {
  return localStorage.getItem('session_token');
}

export async function register(name, email, password) {
  const res = await fetch(`${BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function logout() {
  const token = getToken();
  if (!token) return;
  await fetch(`${BASE}/api/auth/logout`, {
    method: 'POST',
    headers: { 'X-Session-Token': token }
  });
  localStorage.removeItem('session_token');
  localStorage.removeItem('user_name');
}

export async function analyzeTicket(payload) {
  const token = getToken();
  const res = await fetch(`${BASE}/analyze-ticket`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Session-Token': token || ''
    },
    body: JSON.stringify(payload)
  });
  return res.json();
}