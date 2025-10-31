import React from 'react'

function Hero() {
  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="hero" id="hero">
      <div className="container hero__content">
        <div className="hero__badge glow">Marketing • CRM • Estratégia</div>
        <h1 className="hero__title">Lucila Manso</h1>
        <p className="hero__role">Especialista em Marketing, CRM & Estratégia de Relacionamento</p>
        <p className="hero__subtitle">"Transformo dados e estratégias em conexões reais entre marcas e pessoas."</p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollTo('projects') }}>
            Ver Projetos
          </a>
          <a href="#contact" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>
            Contato
          </a>
        </div>
        <div className="hero__orbs" aria-hidden="true">
          <span className="orb orb--1"></span>
          <span className="orb orb--2"></span>
          <span className="orb orb--3"></span>
        </div>
      </div>
      <div className="hero__gradient" aria-hidden="true"></div>
    </div>
  )
}

export default Hero

