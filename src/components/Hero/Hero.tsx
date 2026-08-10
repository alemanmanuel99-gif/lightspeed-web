import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <svg
        className="hero__bolt"
        viewBox="0 0 100 160"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="60,0 15,90 45,90 30,160 90,60 55,60"
          fill="currentColor"
        />
      </svg>
      <div className="hero__container">
        <h1 className="hero__title">
          Desarrollo web a la velocidad de la luz
        </h1>
        <p className="hero__subtitle">
          En Lightspeed construimos sitios y aplicaciones modernas,
          rápidas y a la vanguardia, diseñadas para hacer crecer tu negocio.
        </p>
        <a href="https://wa.me/523332184842"
  target="_blank"
  rel="noopener noreferrer"
  className="hero__cta">
          Solicita tu proyecto
        </a>
      </div>
    </section>
  )
}

export default Hero