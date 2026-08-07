import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__brand">Lightspeed</p>
        <p className="footer__copyright">
          © {currentYear} Lightspeed. Todos los derechos reservados.
        </p>
        <a href="https://wa.me/523332184842"
          target="_blank"
          rel="noopener noreferrer"
          className="footer__whatsapp"
        >
          Escríbenos por WhatsApp
        </a>
      </div>
    </footer>
  )
}

export default Footer