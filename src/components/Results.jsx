import React, { useRef } from 'react'
import { useCounter } from '../hooks/useCounter'

const metrics = [
  { icon: '📬', count: 1000000, label: '+1 milhão de clientes impactados', suffix: '' },
  { icon: '📈', count: 35, label: '+35% em abertura e engajamento', suffix: '%' },
  { icon: '💡', count: 20, label: '+20 campanhas integradas', suffix: '' },
  { icon: '🤝', count: 10, label: '+10 squads colaborando', suffix: '' }
]

function Results() {
  const ref = useRef(null)

  return (
    <section className="section results" id="results" ref={ref}>
      <div className="container">
        <h2>Resultados & Impacto</h2>
        <div className="metrics grid grid--4">
          {metrics.map((metric, idx) => (
            <MetricCard key={idx} metric={metric} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MetricCard({ metric }) {
  const ref = useRef(null)
  const count = useCounter(ref, metric.count, metric.suffix)

  return (
    <div className="metric" ref={ref}>
      <div className="metric__icon">{metric.icon}</div>
      <div className="metric__num">{count}</div>
      <div className="metric__label">{metric.label}</div>
    </div>
  )
}

export default Results

