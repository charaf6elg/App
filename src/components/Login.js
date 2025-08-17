import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function LoginFinal() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError("Veuillez renseigner username et password.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:3000/auth/login",
        { username, mdp: password },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!res.data?.token || !res.data?.role) {
        throw new Error("Données de connexion incomplètes");
      }

      // Stockage des informations d'authentification
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("username", username);

      // Redirection selon le rôle
      switch(res.data.role) {
        case 'admin':
          navigate('/admin/demandes');
          break;
        case 'responsable':
          navigate('/responsable');
          break;
        case 'employe':
          navigate('/employe/demandes');
          break;
        default:
          navigate('/');
      }

    } catch (err) {
      console.error("Erreur login:", err);
      if (err.response) {
        setError(err.response.data?.message || `Erreur ${err.response.status}`);
      } else if (err.request) {
        setError("Aucune réponse du serveur");
      } else {
        setError(err.message || "Erreur lors de la connexion");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <img src="/logo192.png" alt="Logo" className="logo" />

      <div className="login-box">
        <img
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
          alt="User Icon"
          className="user-icon"
        />
        <h2>Welcome to your account !</h2>

        {error && <div className="error-message">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="username" style={{ display: 'none' }}>Username</label>
          <input
            id="username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
          />

          <label htmlFor="password" style={{ display: 'none' }}>Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Connexion…' : 'Login'}
          </button>
        </form>

        {/* Optionnel : bloc debug */}
        {process.env.NODE_ENV === 'development' && (
          <div className="debug-info">
            <strong>State live:</strong>
            <pre>{JSON.stringify({ username, password }, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginFinal;