import React, { useState, useEffect } from 'react'

const testimonials = [
  {
    quote: 'Lucila é uma profissional extremamente estratégica, focada e colaborativa. Sua capacidade de transformar dados em ações de alto impacto faz dela uma referência no time.',
    author: 'Mary, Gerente Executiva de CRM'
  },
  {
    quote: 'Trabalhar com a Lucila é sinônimo de aprendizado e resultado. Ela alia sensibilidade com precisão técnica.',
    author: 'Keise, Coordenadora de Estratégia'
  },
  {
    quote: 'A capacidade da Lucila de unir dados, tecnologia e experiência do cliente é impressionante. Seus projetos sempre geram resultados mensuráveis e superam expectativas.',
    author: 'Carlos, Diretor de Marketing Digital'
  },
  {
    quote: 'Lucila tem uma visão única sobre CRM omnicanal. Ela não apenas entende a técnica, mas também sabe como criar conexões genuínas entre marca e cliente.',
    author: 'Ana, Head de Customer Experience'
  },
  {
    quote: 'Profissional dedicada e sempre disposta a compartilhar conhecimento. A Lucila eleva o nível de todos ao seu redor com sua expertise em CRM e estratégia.',
    author: 'Roberto, Gerente de Produto'
  },
  {
    quote: 'A atenção aos detalhes e o foco em resultados da Lucila são excepcionais. Ela transforma desafios complexos em soluções elegantes e eficientes.',
    author: 'Patricia, Coordenadora de Operações'
  }
]

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goTo = (index) => {
    setCurrentIndex((index + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <h2>Depoimentos</h2>
        <div className="carousel" role="region" aria-label="Depoimentos">
          <button 
            className="carousel__control prev" 
            aria-label="Anterior"
            onClick={() => goTo(currentIndex - 1)}
          >
            ‹
          </button>
          <div 
            className="carousel__track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial, idx) => (
              <figure key={idx} className="testimonial">
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>— {testimonial.author}</figcaption>
              </figure>
            ))}
          </div>
          <button 
            className="carousel__control next" 
            aria-label="Próximo"
            onClick={() => goTo(currentIndex + 1)}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

