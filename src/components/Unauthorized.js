import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '50px',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h1 style={{ color: '#d32f2f' }}>Accès refusé</h1>
      <p style={{ fontSize: '1.2rem', margin: '20px 0' }}>
        Vous n'avez pas les autorisations nécessaires pour accéder à cette page.
      </p>
      <button 
        onClick={() => navigate('/')}
        style={{
          padding: '10px 20px',
          backgroundColor: '#1976d2',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem'
        }}
      >
        Retour à la page d'accueil
      </button>
    </div>
  );
};

export default Unauthorized;