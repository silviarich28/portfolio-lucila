import React, { useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

function IconChip({ icon, label, delay = 0 }) {
  const ref = useRef(null)
  
  useEffect(() => {
    if (!ref.current) return
    const speed = 4500 + (delay * 400)
    let dir = 1
    const interval = setInterval(() => {
      if (ref.current) {
        ref.current.style.transform = `translateY(${dir * 4}px)`
        dir *= -1
      }
    }, speed)
    return () => clearInterval(interval)
  }, [delay])

  return (
    <div className="icon-chip" ref={ref}>
      <span className="icon">{icon}</span>
      <span>{label}</span>
    </div>
  )
}

function About() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container grid grid--2">
        <div className="about__text">
          <h2>Sobre mim</h2>
          <p>Sou especialista em marketing e CRM, com trajetória construída na criação de estratégias que conectam marcas aos seus clientes de forma inteligente, personalizada e mensurável.</p>
          <p>Minha atuação une análise de dados, tecnologia e empatia — sempre com foco em resultados, performance e experiência do cliente.</p>
          <p>Acredito que cada jornada é uma oportunidade de fortalecer o vínculo entre marca e consumidor.</p>
          <div className="about__icons">
            <IconChip icon="💡" label="Estratégia" delay={0} />
            <IconChip icon="📈" label="Dados" delay={1} />
            <IconChip icon="🤝" label="Relacionamento" delay={2} />
          </div>
        </div>
        <div className="about__card">
          <div className="profile-card">
            <div className="profile-photo" aria-hidden="true"></div>
            <div className="profile-info">
              <div className="pill">Disponível para novos desafios</div>
              <ul>
                <li>CRM Omnicanal</li>
                <li>Jornadas Automatizadas</li>
                <li>Medição e KPIs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

