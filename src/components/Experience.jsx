import React, { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

const experiences = [
  {
    tag: 'Especialista em CRM e Estratégia',
    company: 'Caixa Vida e Previdência (CVP) / Elo',
    period: '[Inserir período de atuação]',
    title: 'Liderança em estratégias de CRM omnicanal',
    description: 'Foco em campanhas de ciclo de vida, reativação e fidelização. Desenvolvimento de jornadas automatizadas, análises de performance e integração de dados entre squads multidisciplinares (TI, Marketing e CX).'
  }
]

function Experience() {
  const ref = useRef(null)
  
  return (
    <section className="section experience" id="experience" ref={ref}>
      <div className="container">
        <h2>Experiência Profissional</h2>
        <div className="timeline">
          <div className="timeline__line" aria-hidden="true"></div>
          {experiences.map((exp, idx) => (
            <ExperienceItem key={idx} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceItem({ experience }) {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <article className="timeline__item reveal" ref={ref}>
      <div className="timeline__dot"></div>
      <div className="timeline__content card">
        <div className="meta">
          <span className="tag">{experience.tag}</span>
          <span className="company">{experience.company}</span>
          <span className="period">{experience.period}</span>
        </div>
        <h3>{experience.title}</h3>
        <p>{experience.description}</p>
      </div>
    </article>
  )
}

export default Experience

