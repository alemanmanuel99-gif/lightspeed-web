import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">Lightspeed</div>
        <nav className="header__nav">
          <a href="#services" className="header__link">Servicios</a>
          <a href="#portfolio" className="header__link">Portafolio</a>
          <a href="#process" className="header__link">Proceso</a>
          <a href="#about" className="header__link">Nosotros</a>
          <a href="#contact" className="header__link">Contacto</a>
        </nav>
      </div>
    </header>
  )
}

export default Header