import React from 'react'

const skills = [
  'Salesforce Marketing Cloud 🧩',
  'Estratégia de CRM e Lifecycle',
  'Automação de Jornadas',
  'Data & Analytics',
  'Power BI / Excel Avançado',
  'Gestão de Projetos',
  'Comunicação Estratégica'
]

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <h2>Habilidades & Ferramentas</h2>
        <div className="skill-grid">
          {skills.map((skill, idx) => (
            <div key={idx} className="skill">{skill}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

