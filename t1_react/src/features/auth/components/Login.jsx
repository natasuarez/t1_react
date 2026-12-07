import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    const savedUserRaw = localStorage.getItem('aureum_registered_user');

    if (savedUserRaw) {
      const savedUser = JSON.parse(savedUserRaw);
      if (savedUser.email === cleanEmail && savedUser.password !== password) {
        setError('Contraseña incorrecta para este correo registrado.');
        return;
      }
      localStorage.setItem(
        'aureum_session',
        JSON.stringify({ nombre: savedUser.nombre || cleanEmail, email: cleanEmail, remember })
      );
    } else {
      localStorage.setItem(
        'aureum_session',
        JSON.stringify({ nombre: cleanEmail.split('@')[0], email: cleanEmail, remember })
      );
    }

    // Esto es lo que te redirige a la página principal al iniciar sesión
    navigate('/');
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
          <h2 style={{ fontWeight: 'bold', fontSize: '22px', color: '#111827', margin: '0 0 4px' }}>Iniciar Sesión</h2>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
            Ingresa a tu cuenta para gestionar tus compras
          </p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '10px 12px', borderRadius: '8px', fontSize: '14px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label htmlFor="userEmail" style={{ display: 'block', fontWeight: '600', color: '#111827', fontSize: '14px', marginBottom: '6px' }}>
              Correo Electrónico
            </label>
            <input
              type="email"
              id="userEmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@ejemplo.com"
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label htmlFor="userPassword" style={{ fontWeight: '600', color: '#111827', fontSize: '14px' }}>
                Contraseña
              </label>
              <Link to="/recuperar-password" style={{ textDecoration: 'none', color: '#4b5563', fontSize: '12px' }}>
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <input
              type="password"
              id="userPassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              id="rememberCheck"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <label htmlFor="rememberCheck" style={{ color: '#4b5563', fontSize: '14px' }}>
              Recordar mi sesión
            </label>
          </div>

          <button
            type="submit"
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#D4AF37', color: '#111827', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' }}
          >
            Ingresar a mi Cuenta
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e5e7eb', fontSize: '14px' }}>
          <span style={{ color: '#6b7280' }}>¿Aún no tienes cuenta? </span>
          <Link to="/registro" style={{ fontWeight: 'bold', color: '#111827', textDecoration: 'none' }}>
            Regístrate aquí
          </Link>
        </div>
      </div>
    </div>
  );
};