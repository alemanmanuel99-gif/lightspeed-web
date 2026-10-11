import './Portfolio.css'
import veterinariaImg from '../../assets/veterinaria-jardines.jpg'

const projects = [
  {
    name: 'Proyecto E-commerce',
    category: 'E-commerce',
    description: 'Tienda en línea con pasarela de pagos y gestión de inventario.',
  },
  {
    name: 'Veterinaria Jardines',
    category: 'Landing Page',
    description: 'Landing page para clínica veterinaria en Guadalajara con agendado de citas en línea, urgencias 24/7 y hotel para mascotas.',
    url: 'https://veterinariajardines.com/',
    image: veterinariaImg,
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
              {project.image ? (
                <img
                  src={project.image}
                  alt={`Captura del proyecto ${project.name}`}
                  className="portfolio__image"
                />
              ) : (
                <div className="portfolio__image-placeholder">
                  {project.category}
                </div>
              )}
              <h3 className="portfolio__card-title">{project.name}</h3>
              <p className="portfolio__card-description">{project.description}</p>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio__link"
                >
                  Ver sitio →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio