import { useState } from 'react';
import { register } from '../api';

export default function Register({ onSuccess, goToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const data = await register(name, email, password);
    setLoading(false);
    if (data.token) {
      localStorage.setItem('session_token', data.token);
      localStorage.setItem('user_name', name);
      onSuccess();
    } else {
      setError(data.error || 'Registration failed');
    }
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={styles.input}
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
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
          minLength={6}
        />
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.btn} type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>
      <p style={styles.link}>
        Already have an account?{' '}
        <span onClick={goToLogin} style={styles.a}>Login</span>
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