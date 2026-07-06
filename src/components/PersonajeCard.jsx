import React from 'react';

const PersonajeCard = ({ personaje, alSeleccionar }) => {
  return (
    <div className="card h-100 shadow-sm border-secondary">
      <img 
        src={personaje.imagen} 
        className="card-img-top" 
        alt={personaje.nombre} 
        
        style={{ height: '350px', objectFit: 'cover', objectPosition: 'top center' }} 
      />
      <div className="card-body d-flex flex-column justify-content-between bg-dark text-light text-center">
        <h5 className="card-title m-0 fw-bold">{personaje.nombre}</h5>
        <button 
          className="btn btn-outline-warning w-100 mt-3 fw-bold" 
          onClick={() => alSeleccionar(personaje)}
        >
          Más información
        </button>
      </div>
    </div>
  );
};

export default PersonajeCard;