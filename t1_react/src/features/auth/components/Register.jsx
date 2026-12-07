import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    const nuevoUsuario = {
      nombre: formData.nombre.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
    };

    localStorage.setItem('aureum_registered_user', JSON.stringify(nuevoUsuario));
    localStorage.setItem('aureum_session', JSON.stringify(nuevoUsuario));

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
          <h2 style={{ fontWeight: 'bold', fontSize: '22px', color: '#111827', margin: '0 0 4px' }}>Crear Cuenta</h2>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
            Regístrate para acceder a piezas exclusivas
          </p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '10px 12px', borderRadius: '8px', fontSize: '14px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '14px' }}>
            <label htmlFor="regName" style={{ display: 'block', fontWeight: '600', color: '#111827', fontSize: '14px', marginBottom: '6px' }}>
              Nombre Completo
            </label>
            <input
              type="text"
              id="regName"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label htmlFor="regEmail" style={{ display: 'block', fontWeight: '600', color: '#111827', fontSize: '14px', marginBottom: '6px' }}>
              Correo Electrónico
            </label>
            <input
              type="email"
              id="regEmail"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="nombre@ejemplo.com"
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label htmlFor="regPassword" style={{ display: 'block', fontWeight: '600', color: '#111827', fontSize: '14px', marginBottom: '6px' }}>
              Contraseña
            </label>
            <input
              type="password"
              id="regPassword"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mínimo 6 caracteres"
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="regConfirmPassword" style={{ display: 'block', fontWeight: '600', color: '#111827', fontSize: '14px', marginBottom: '6px' }}>
              Confirmar Contraseña
            </label>
            <input
              type="password"
              id="regConfirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repite tu contraseña"
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>

          <button
            type="submit"
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#D4AF37', color: '#111827', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' }}
          >
            Registrarme e Ingresar
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e5e7eb', fontSize: '14px' }}>
          <span style={{ color: '#6b7280' }}>¿Ya tienes una cuenta? </span>
          <Link to="/login" style={{ fontWeight: 'bold', color: '#111827', textDecoration: 'none' }}>
            Inicia sesión
          </Link>
        </div>
      </div>
    </div>
  );
};