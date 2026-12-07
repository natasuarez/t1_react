import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px', backgroundColor: '#f8f9fa' }}>
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#ffffff', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '28px' }}>👑</span>
            <span style={{ fontWeight: 'bold', color: '#111827', fontSize: '24px', letterSpacing: '1px' }}>
              AUREUM
            </span>
          </Link>
          <h2 style={{ fontWeight: 'bold', fontSize: '22px', color: '#111827', margin: '0 0 4px' }}>Recuperar Contraseña</h2>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
            Ingresa tu correo y te enviaremos instrucciones para restablecerla
          </p>
        </div>

        {enviado ? (
          <div style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '12px', borderRadius: '8px', fontSize: '14px', marginBottom: '16px' }}>
            Si el correo <strong>{email}</strong> está registrado, hemos enviado un enlace de recuperación.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="recoverEmail" style={{ display: 'block', fontWeight: '600', color: '#111827', fontSize: '14px', marginBottom: '6px' }}>
                Correo Electrónico
              </label>
              <input
                type="email"
                id="recoverEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@ejemplo.com"
                required
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#111827', boxSizing: 'border-box' }}
              />
            </div>

            <button
              type="submit"
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#D4AF37', color: '#111827', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' }}
            >
              Enviar Enlace de Recuperación
            </button>
          </form>
        )}

        <div style={{ textAlign: 'center', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e5e7eb', fontSize: '14px' }}>
          <Link to="/login" style={{ fontWeight: 'bold', color: '#111827', textDecoration: 'none' }}>
            ← Volver a Iniciar Sesión
          </Link>
        </div>
      </div>
    </div>
  );
};