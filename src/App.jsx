import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ListaPersonajes from './components/ListaPersonajes';
import DetallePersonaje from './components/DetallePersonaje';
import Footer from './components/Footer';
import { personajesGOT } from './data/personajes';

function App() {

  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(() => {
    const guardado = localStorage.getItem('ultimoPersonajeSeleccionado');
    return guardado ? JSON.parse(guardado) : null;
  });

  
  useEffect(() => {
    if (personajeSeleccionado) {
      localStorage.setItem('ultimoPersonajeSeleccionado', JSON.stringify(personajeSeleccionado));
    }
  }, [personajeSeleccionado]);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      
      <main className="container flex-grow-1">
        <h3 className="text-center mb-4 text-dark text-uppercase fw-bold">
          Catálogo de Personajes
        </h3>
        
        
        <ListaPersonajes 
          personajes={personajesGOT} 
          alSeleccionar={setPersonajeSeleccionado} 
        />

        
        <DetallePersonaje personaje={personajeSeleccionado} />
      </main>

      
      <Footer />
    </div>
  );
}

export default App;