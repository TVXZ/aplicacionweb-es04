import React from 'react';

const DetallePersonaje = ({ personaje }) => {
  if (!personaje) {
    return (
      <div className="alert alert-dark text-center my-5 shadow-sm fw-semibold" role="alert">
        Selecciona un personaje del catálogo para visualizar sus detalles históricos.
      </div>
    );
  }

  return (
    <div className="card my-5 border-secondary shadow bg-dark text-white">
      <div className="row g-0">
        <div className="col-md-4">
          <img 
            src={personaje.imagen} 
            className="img-fluid rounded-start h-100" 
            alt={personaje.nombre} 
            style={{ objectFit: 'cover', minHeight: '300px' }}
          />
        </div>
        <div className="col-md-8">
          <div className="card-body d-flex flex-column justify-content-center h-100 p-4">
            <h2 className="card-title border-bottom border-warning pb-2 text-warning">{personaje.nombre}</h2>
            <p className="card-text fs-5 mt-3 italic text-light-50">"{personaje.descripcion}"</p>
            <hr className="border-secondary" />
            <p className="card-text"><strong>Casa Nobiliaria:</strong> {personaje.casa}</p>
            <p className="card-text"><strong>Actor:</strong> {personaje.actor}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetallePersonaje;