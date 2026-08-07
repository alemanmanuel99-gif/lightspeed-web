import './Testimonials.css'

const testimonials = [
  {
    name: 'Ana Martínez',
    role: 'Directora General, Empresa A',
    quote: 'El equipo de Lightspeed entendió nuestra visión desde el primer día y entregó un sitio que superó nuestras expectativas.',
  },
  {
    name: 'Carlos Ramírez',
    role: 'Fundador, Empresa B',
    quote: 'Rapidez, profesionalismo y resultados. Nuestra conversión en línea mejoró notablemente después del rediseño.',
  },
  {
    name: 'Sofía López',
    role: 'Gerente de Marketing, Empresa C',
    quote: 'La automatización que implementaron nos ahorra horas de trabajo manual cada semana.',
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials__container">
        <h2 className="testimonials__title">Lo que dicen nuestros clientes</h2>
        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="testimonials__card">
              <p className="testimonials__quote">"{testimonial.quote}"</p>
              <p className="testimonials__name">{testimonial.name}</p>
              <p className="testimonials__role">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials