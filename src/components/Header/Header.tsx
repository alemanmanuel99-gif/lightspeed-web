import { useState } from 'react'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">Lightspeed</div>

        <button
          className="header__toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Abrir menú de navegación"
          aria-expanded={isMenuOpen}
        >
          <span className="header__toggle-bar" />
          <span className="header__toggle-bar" />
          <span className="header__toggle-bar" />
        </button>

        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          <a href="#services" className="header__link" onClick={closeMenu}>Servicios</a>
          <a href="#portfolio" className="header__link" onClick={closeMenu}>Portafolio</a>
          <a href="#process" className="header__link" onClick={closeMenu}>Proceso</a>
          <a href="#about" className="header__link" onClick={closeMenu}>Nosotros</a>
          <a href="https://wa.me/523332184842"
  target="_blank"
  rel="noopener noreferrer"
  className="header__link"
  onClick={closeMenu}>Contacto</a>
        </nav>
      </div>
    </header>
  )
}

export default Header