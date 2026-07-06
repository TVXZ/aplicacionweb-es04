import React from 'react';
import PersonajeCard from './PersonajeCard';

const ListaPersonajes = ({ personajes, alSeleccionar }) => {
  return (
    <div className="row g-4 justify-content-center">
      {personajes.map((personaje) => (
        <div key={personaje.id} className="col-12 col-sm-6 col-md-4">
          <PersonajeCard 
            personaje={personaje} 
            alSeleccionar={alSeleccionar} 
          />
        </div>
      ))}
    </div>
  );
};

export default ListaPersonajes;