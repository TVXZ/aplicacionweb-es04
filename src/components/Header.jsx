import React from 'react';

const Header = () => {
  return (
    <header className="bg-dark text-white py-5 text-center mb-4" style={{
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.85)), url("/fondo.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="container py-3">
        <h1 className="display-4 fw-bold text-uppercase tracking-wider" style={{ fontFamily: 'Georgia, serif', color: '#f0ad4e' }}>
          Game of Thrones
        </h1>
        <p className="lead text-light-50 fs-4">Explora las dinastías y personajes más icónicos de Westeros</p>
      </div>
    </header>
  );
};

export default Header;