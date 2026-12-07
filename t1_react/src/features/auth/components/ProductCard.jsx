import React, { useState } from 'react';

export const ProductCard = ({ id, imagen, titulo, descripcion, precio, pureza, onAddToCart }) => {
  const [agregado, setAgregado] = useState(false);

  const handleClick = () => {
    if (onAddToCart) {
      onAddToCart({ id, imagen, titulo, descripcion, precio, pureza });
    }
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1200);
  };

  return (
    <div className="col-md-4">
      <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden bg-white">
        <div className="position-relative bg-light" style={{ height: '260px' }}>
          <img
            src={imagen}
            alt={titulo}
            className="w-100 h-100 object-fit-cover"
            width="400"
            height="260"
            loading="lazy"
          />
          <span
            className="position-absolute top-0 end-0 text-dark badge m-3 fw-bold rounded-2 px-3 py-2"
            style={{ backgroundColor: '#D4AF37' }}
          >
            {pureza}
          </span>
        </div>
        <div className="card-body p-4 d-flex flex-column text-center">
          <h3 className="card-title h5 fw-bold text-dark mb-2">{titulo}</h3>
          <p className="card-text text-muted small flex-grow-1">
            {descripcion}
          </p>
          <div className="my-3">
            <span className="fs-4 fw-bold text-dark">{precio}</span>
          </div>
          <button
            type="button"
            onClick={handleClick}
            className="btn fw-bold text-dark w-100 rounded-2 py-2 border-0 shadow-sm"
            style={{ backgroundColor: agregado ? '#a7f3d0' : '#D4AF37' }}
          >
            {agregado ? '✓ Añadido al Carrito' : 'Añadir al Carrito'}
          </button>
        </div>
      </div>
    </div>
  );
};