import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__container">
        <h1 className="hero__title">
          Desarrollo web a la velocidad de la luz
        </h1>
        <p className="hero__subtitle">
          En Lightspeed construimos sitios y aplicaciones modernas,
          rápidas y a la vanguardia, diseñadas para hacer crecer tu negocio.
        </p>
        <a href="#contact" className="hero__cta">
          Solicita tu proyecto
        </a>
      </div>
    </section>
  )
}

export default Hero