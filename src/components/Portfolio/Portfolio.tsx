import './Portfolio.css'

const projects = [
  {
    name: 'Proyecto E-commerce',
    category: 'E-commerce',
    description: 'Tienda en línea con pasarela de pagos y gestión de inventario.',
  },
  {
    name: 'Proyecto Corporativo',
    category: 'Sitio Web',
    description: 'Sitio institucional con enfoque en generación de leads.',
  },
  {
    name: 'Proyecto Web App',
    category: 'Aplicación Web',
    description: 'Plataforma interna con automatización de procesos.',
  },
]

function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio__container">
        <h2 className="portfolio__title">Portafolio</h2>
        <div className="portfolio__grid">
          {projects.map((project) => (
            <div key={project.name} className="portfolio__card">
              <div className="portfolio__image-placeholder">
                {project.category}
              </div>
              <h3 className="portfolio__card-title">{project.name}</h3>
              <p className="portfolio__card-description">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio