import { useEffect } from 'react'
import { prefersReducedMotion } from '../lib/media.ts'

/** Adds `is-revealed` to each [data-reveal] element as it scrolls into view. */
export function useReveal(): void {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    if (prefersReducedMotion()) {
      elements.forEach((element) => element.classList.add('is-revealed'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      // A low threshold so very tall sections still reveal on small screens.
      { threshold: 0.05, rootMargin: '0px 0px -8% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}
