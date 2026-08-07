import './Services.css'

const services = [
  {
    title: 'Desarrollo Web',
    description: 'Sitios y aplicaciones a medida, rápidos y escalables.',
  },
  {
    title: 'Diseño UI/UX',
    description: 'Interfaces modernas centradas en la experiencia del usuario.',
  },
  {
    title: 'E-commerce',
    description: 'Tiendas en línea optimizadas para conversión.',
  },
  {
    title: 'Automatización de Procesos y Agentes de IA',
    description: 'Soluciones inteligentes que optimizan flujos de trabajo y reducen tareas manuales.',
  },
  {
    title: 'Mantenimiento y Soporte',
    description: 'Actualizaciones, seguridad y soporte continuo.',
  },
]

function Services() {
  return (
    <section id="services" className="services">
      <div className="services__container">
        <h2 className="services__title">Servicios</h2>
        <div className="services__grid">
          {services.map((service) => (
            <div key={service.title} className="services__card">
              <h3 className="services__card-title">{service.title}</h3>
              <p className="services__card-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services