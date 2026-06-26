import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

export default function App() {
  const [page, setPage] = useState(
    localStorage.getItem('session_token') ? 'dashboard' : 'login'
  );

  return (
    <>
      {page === 'login' && (
        <Login
          onSuccess={() => setPage('dashboard')}
          goToRegister={() => setPage('register')}
        />
      )}
      {page === 'register' && (
        <Register
          onSuccess={() => setPage('dashboard')}
          goToLogin={() => setPage('login')}
        />
      )}
      {page === 'dashboard' && (
        <Dashboard onLogout={() => setPage('login')} />
      )}
    </>
  );
}