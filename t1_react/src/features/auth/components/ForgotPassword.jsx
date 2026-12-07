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
                <h2 className="fw-bold fs-4 text-dark mb-1">Recuperar Contraseña</h2>
                <p className="text-muted small mb-0">
                  Ingresa tu correo y te enviaremos instrucciones para restablecerla
                </p>
              </div>

              {enviado ? (
                <div className="alert alert-success small" role="alert">
                  Si el correo <strong>{email}</strong> está registrado, hemos enviado un enlace de recuperación.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="recoverEmail" className="form-label fw-medium text-dark small">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className="form-control bg-light border-0 shadow-none py-2 px-3"
                      id="recoverEmail"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@ejemplo.com"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn fw-bold text-dark w-100 py-2 border-0 shadow-sm rounded-2"
                    style={{ backgroundColor: '#D4AF37' }}
                  >
                    Enviar Enlace de Recuperación
                  </button>
                </form>
              )}

              <div className="text-center mt-4 pt-3 border-top">
                <Link to="/login" className="fw-bold text-dark text-decoration-none small">
                  ← Volver a Iniciar Sesión
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};