import { useState } from 'react';
import { login } from '../api';

export default function Login({ onSuccess, goToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const data = await login(email, password);
    setLoading(false);
    if (data.token) {
      localStorage.setItem('session_token', data.token);
      localStorage.setItem('user_name', data.name || '');
      onSuccess();
    } else {
      setError(data.error || 'Login failed');
    }
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>QueueStorm Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.btn} type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p style={styles.link}>
        No account?{' '}
        <span onClick={goToRegister} style={styles.a}>Register</span>
      </p>
    </div>
  );
}

const styles = {
  card: { maxWidth: 400, margin: '80px auto', padding: 32, border: '1px solid #ddd', borderRadius: 12 },
  title: { marginBottom: 24, fontSize: 22 },
  input: { display: 'block', width: '100%', marginBottom: 12, padding: '10px 12px', borderRadius: 6, border: '1px solid #ccc', fontSize: 15, boxSizing: 'border-box' },
  btn: { width: '100%', padding: '11px', background: '#3B5BDB', color: '#fff', border: 'none', borderRadius: 6, fontSize: 15, cursor: 'pointer' },
  error: { color: '#c0392b', fontSize: 14, marginBottom: 8 },
  link: { marginTop: 16, textAlign: 'center', fontSize: 14 },
  a: { color: '#3B5BDB', cursor: 'pointer', textDecoration: 'underline' }
};