import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Register = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [mensaje, setMensaje] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensaje(null);

    if (formData.password.length < 6) {
      setMensaje({ tipo: 'danger', texto: 'La contraseña debe tener al menos 6 caracteres.' });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMensaje({ tipo: 'danger', texto: 'Las contraseñas no coinciden.' });
      return;
    }

    // Guarda el usuario de ejemplo en localStorage para simular registro funcional
    localStorage.setItem(
      'aureum_user',
      JSON.stringify({ nombre: formData.nombre, email: formData.email })
    );

    setMensaje({
      tipo: 'success',
      texto: `¡Registro exitoso! Bienvenido/a, ${formData.nombre}. Ya puedes iniciar sesión.`,
    });
    setFormData({ nombre: '', email: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-sm-5 bg-white">
              <div className="text-center mb-4">
                <Link to="/" className="text-decoration-none d-inline-flex align-items-center gap-2 mb-2">
                  <span className="fs-2">👑</span>
                  <span className="fw-bold text-dark fs-3" style={{ letterSpacing: '1px' }}>
                    AUREUM
                  </span>
                </Link>
                <h2 className="fw-bold fs-4 text-dark mb-1">Crear Cuenta</h2>
                <p className="text-muted small mb-0">Regístrate para acceder a piezas exclusivas</p>
              </div>

              {mensaje && (
                <div className={`alert alert-${mensaje.tipo} py-2 small`} role="alert">
                  {mensaje.texto}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="regName" className="form-label fw-medium text-dark small">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    className="form-control bg-light border-0 shadow-none py-2 px-3"
                    id="regName"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="regEmail" className="form-label fw-medium text-dark small">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    className="form-control bg-light border-0 shadow-none py-2 px-3"
                    id="regEmail"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nombre@ejemplo.com"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="regPassword" className="form-label fw-medium text-dark small">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    className="form-control bg-light border-0 shadow-none py-2 px-3"
                    id="regPassword"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Mínimo 6 caracteres"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="regConfirmPassword" className="form-label fw-medium text-dark small">
                    Confirmar Contraseña
                  </label>
                  <input
                    type="password"
                    className="form-control bg-light border-0 shadow-none py-2 px-3"
                    id="regConfirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repite tu contraseña"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn fw-bold text-dark w-100 py-2 border-0 shadow-sm rounded-2"
                  style={{ backgroundColor: '#D4AF37' }}
                >
                  Registrarme
                </button>
              </form>

              <div className="text-center mt-4 pt-3 border-top">
                <span className="text-muted small">¿Ya tienes una cuenta? </span>
                <Link to="/login" className="fw-bold text-dark text-decoration-none small">
                  Inicia sesión
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};