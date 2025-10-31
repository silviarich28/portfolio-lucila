import { useEffect } from 'react'

export function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    const elements = ref.current.querySelectorAll('.reveal')
    if (elements.length > 0) {
      elements.forEach(el => observer.observe(el))
    } else if (ref.current.classList?.contains('reveal')) {
      observer.observe(ref.current)
    }

    return () => {
      if (elements.length > 0) {
        elements.forEach(el => observer.unobserve(el))
      } else if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])
}

