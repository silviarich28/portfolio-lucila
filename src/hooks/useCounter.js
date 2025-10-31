import { useState, useEffect, useRef } from 'react'

export function useCounter(ref, target, suffix = '') {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!ref.current || hasAnimated.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true
            
            const duration = 1600
            const start = performance.now()
            const startVal = 0

            const format = (n) => {
              if (suffix === '%') {
                return `${Math.round(n)}%`
              }
              return n.toLocaleString('pt-BR')
            }

            const tick = (now) => {
              const progress = Math.min((now - start) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              const value = startVal + (target - startVal) * eased
              setCount(value)
              
              if (progress < 1) {
                requestAnimationFrame(tick)
              } else {
                setCount(target)
              }
            }

            requestAnimationFrame(tick)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(ref.current)

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [ref, target, suffix])

  if (suffix === '%') {
    return `${Math.round(count)}%`
  }
  return count.toLocaleString('pt-BR')
}

