import './Process.css'

const steps = [
  {
    number: '01',
    title: 'Descubrimiento',
    description: 'Analizamos tus objetivos, negocio y necesidades técnicas.',
  },
  {
    number: '02',
    title: 'Diseño',
    description: 'Creamos bocetos y prototipos visuales para tu aprobación.',
  },
  {
    number: '03',
    title: 'Desarrollo',
    description: 'Construimos el producto con código limpio y escalable.',
  },
  {
    number: '04',
    title: 'Lanzamiento y Soporte',
    description: 'Publicamos tu proyecto y damos mantenimiento continuo.',
  },
]

function Process() {
  return (
    <section id="process" className="process">
      <div className="process__container">
        <h2 className="process__title">Nuestro Proceso</h2>
        <div className="process__grid">
          {steps.map((step) => (
            <div key={step.number} className="process__step">
              <span className="process__number">{step.number}</span>
              <h3 className="process__step-title">{step.title}</h3>
              <p className="process__step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process