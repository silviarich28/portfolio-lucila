import React from 'react'

const projects = [
  {
    id: 'vida',
    title: 'Revitalização da Jornada Vida',
    description: 'Redesenho completo das comunicações de ciclo de vida, ampliando o volume de clientes impactados e otimizando cadastros válidos.'
  },
  {
    id: 'painel',
    title: 'Painel de Resultados CRM',
    description: 'Dashboard interativo de performance e KPIs, integrando Marketing Cloud e Power BI.'
  },
  {
    id: 'elo',
    title: 'Campanhas Integradas Elo',
    description: 'Estratégia segmentada por personas, ampliando engajamento e conversão nas jornadas automatizadas.'
  }
]

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2>Principais Projetos</h2>
        <div className="cards grid grid--3">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card hover-reveal">
      <div className={`project-card__media project--${project.id}`}></div>
      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  )
}

export default Projects

