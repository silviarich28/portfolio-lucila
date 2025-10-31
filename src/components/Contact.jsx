import React, { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [feedback, setFeedback] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = formData
    const validEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email)

    if (!name.trim() || !validEmail || !message.trim()) {
      setFeedback('Por favor, preencha todos os campos corretamente.')
      return
    }

    setFeedback('Mensagem enviada! Obrigado pelo contato.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section className="section contact" id="contact">
      <div className="container grid grid--2">
        <div>
          <h2>Contato</h2>
          <p>Vamos conversar sobre como posso ajudar seu time a crescer com CRM e estratégia orientada por dados.</p>
          <div className="socials">
            <a href="#" aria-label="LinkedIn" className="social">in</a>
            <a href="#" aria-label="Instagram" className="social">ig</a>
            <a href="mailto:contato@lucilamanso.com" aria-label="E-mail" className="social">@</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            <span>Nome</span>
            <input 
              type="text" 
              name="name" 
              placeholder="Seu nome" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </label>
          <label>
            <span>E-mail</span>
            <input 
              type="email" 
              name="email" 
              placeholder="seu@email.com" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </label>
          <label>
            <span>Mensagem</span>
            <textarea 
              name="message" 
              rows="5" 
              placeholder="Escreva sua mensagem" 
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </label>
          <button type="submit" className="btn btn-primary">Enviar</button>
          <p 
            className="form-feedback" 
            role="status" 
            aria-live="polite"
            style={{ color: feedback.includes('Por favor') ? '#b00020' : '#2e7d32' }}
          >
            {feedback}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact

