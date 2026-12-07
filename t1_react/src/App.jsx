import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './features/landing/components/Header';
import { Main } from './features/landing/components/Main';
import { Footer } from './features/landing/components/Footer';
import { Login } from './features/auth/components/Login';
import { Register } from './features/auth/components/Register';
import { ForgotPassword } from './features/auth/components/ForgotPassword';

const Rickandmorty = lazy(() =>
  import('./features/landing/components/Rickandmorty').then((m) => ({ default: m.Rickandmorty }))
);

function CartPage({ cart, onRemove, onClear }) {
  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <div className="container py-5" style={{ minHeight: '70vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark m-0">🛍️ Tu Carrito ({totalItems})</h2>
        <Link to="/" className="btn btn-outline-dark btn-sm">
          ← Seguir comprando
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center bg-white rounded-4">
          <p className="text-muted mb-3">Aún no has agregado joyas a tu carrito.</p>
          <div>
            <Link
              to="/"
              className="btn fw-bold text-dark px-4 py-2 border-0"
              style={{ backgroundColor: '#D4AF37' }}
            >
              Ver Catálogo
            </Link>
          </div>
        </div>
      ) : (
        <div className="card border-0 shadow-sm p-4 bg-white rounded-4">
          <ul className="list-group list-group-flush mb-4">
            {cart.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center py-3"
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={item.imagen}
                    alt={item.titulo}
                    style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                  <div>
                    <h3 className="h6 fw-bold text-dark mb-1">{item.titulo}</h3>
                    <small className="text-muted">
                      Pureza: {item.pureza} | {item.precio} × <strong>{item.cantidad}</strong>
                    </small>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="btn btn-sm btn-outline-danger"
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-end gap-2">
            <button type="button" onClick={onClear} className="btn btn-outline-secondary">
              Vaciar carrito
            </button>
            <button
              type="button"
              onClick={() => {
                alert('¡Pedido confirmado! Gracias por comprar en AUREUM.');
                onClear();
              }}
              className="btn fw-bold text-dark border-0 px-4"
              style={{ backgroundColor: '#D4AF37' }}
            >
              Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('aureum_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('aureum_cart', JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (producto) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === producto.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prevCart, { ...producto, cantidad: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <Router basename="/t1_react">
      <div className="d-flex flex-column min-vh-100">
        <Header cartCount={totalItems} />

        <Suspense fallback={<div className="text-center py-5 text-dark fw-semibold">Cargando contenido...</div>}>
          <Routes>
            <Route path="/" element={<Main onAddToCart={handleAddToCart} />} />
            <Route path="/cadenas" element={<Main onAddToCart={handleAddToCart} />} />
            <Route path="/anillos" element={<Main onAddToCart={handleAddToCart} />} />
            <Route path="/inversion" element={<Main onAddToCart={handleAddToCart} />} />
            <Route
              path="/carrito"
              element={
                <CartPage
                  cart={cart}
                  onRemove={handleRemoveFromCart}
                  onClear={handleClearCart}
                />
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route path="/recuperar-password" element={<ForgotPassword />} />
            <Route path="/rickandmorty" element={<Rickandmorty />} />
          </Routes>
        </Suspense>

        <Footer />
      </div>
    </Router>
  );
}

export default App;