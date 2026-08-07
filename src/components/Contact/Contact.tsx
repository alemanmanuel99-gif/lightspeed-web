import { useState, type FormEvent } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Datos del formulario:', formData)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <h2 className="contact__title">Contáctanos</h2>
        <p className="contact__subtitle">
          Cuéntanos sobre tu proyecto y te contactaremos a la brevedad.
        </p>
        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label htmlFor="name" className="contact__label">Nombre</label>
            <input
              type="text"
              id="name"
              name="name"
              className="contact__input"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="contact__field">
            <label htmlFor="email" className="contact__label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="contact__input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="contact__field">
            <label htmlFor="message" className="contact__label">Mensaje</label>
            <textarea
              id="message"
              name="message"
              className="contact__textarea"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              required
            />
          </div>
          <button type="submit" className="contact__submit">
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact