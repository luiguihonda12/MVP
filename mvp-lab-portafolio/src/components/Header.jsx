import { useState, useEffect } from 'react';

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuAbierto(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="header">
      <div className="container header-content">
        <a href="#" className="logo" onClick={cerrarMenu}>
          <img src="/assets/logo.png" alt="Logo MVP LAB" className="logo-img" />
          <span>MVP LAB</span>
        </a>

        <nav className="nav" aria-label="Navegación principal">
          <a href="#portafolio">Portafolio</a>
          <a href="#servicios">Servicios</a>
          <a href="#precios">Precios</a>
          <a href="#contacto" className="btn-primario">
            Contacto
          </a>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuAbierto}
          aria-controls="nav-movil"
          aria-label={menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          onClick={() => setMenuAbierto((prev) => !prev)}
        >
          {menuAbierto ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {menuAbierto && (
        <nav id="nav-movil" className="nav-movil" aria-label="Navegación móvil">
          <div className="container nav-movil-lista">
            <a href="#portafolio" onClick={cerrarMenu}>Portafolio</a>
            <a href="#servicios" onClick={cerrarMenu}>Servicios</a>
            <a href="#precios" onClick={cerrarMenu}>Precios</a>
            <a href="#contacto" className="btn-primario" onClick={cerrarMenu}>
              Contacto
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
