import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import type { RefObject } from 'react'
import { currentLayout } from '../lib/media.ts'

gsap.registerPlugin(useGSAP)

declare global {
  interface Window {
    /** Tells the inline script in index.html that the entrance has started. */
    __yaEntrance?: boolean
  }
}

/** One-time hero intro. The inline script in index.html adds `is-entering` before first paint. */
export function useEntrance(scope: RefObject<HTMLDivElement | null>): void {
  useGSAP(
    (_context, contextSafe) => {
      const root = document.documentElement
      if (!contextSafe || !root.classList.contains('is-entering')) return
      let cancelled = false

      const play = contextSafe(() => {
        if (cancelled || !root.classList.contains('is-entering')) return
        window.__yaEntrance = true
        const desktop = currentLayout() === 'desktop'
        const hidden = { opacity: 0, y: desktop ? 6 : 4 }
        const shown = { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', clearProps: 'opacity,transform' }
        const timeline = gsap.timeline()

        timeline.fromTo('.lid', { opacity: 1, scaleY: 1, transformOrigin: '50% 0%' },
          { scaleY: 0, duration: 1, ease: 'power3.inOut', stagger: 0.06 }, 0.06)
        timeline.fromTo(desktop ? '.nav .col' : '.menu-btn', hidden, { ...shown, stagger: 0.06 }, 0.5)
        timeline.fromTo('.tagline', hidden, shown, 0.7)
        // .headline is centred with a CSS transform on desktop, so animate yPercent only.
        timeline.fromTo('.headline', { opacity: 1, yPercent: 100, clipPath: 'inset(-100% -8px 100% -8px)' },
          { yPercent: 0, clipPath: 'inset(0% -8px 0% -8px)', duration: 1, ease: 'expo.out', clearProps: 'opacity,transform,clipPath' }, 0.85)
        timeline.fromTo('.cta', { opacity: 1, clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'expo.out', clearProps: 'opacity,clipPath' }, 1.1)
        root.classList.remove('is-entering')
      })

      void Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 450))]).then(play)

      return () => {
        cancelled = true
      }
    },
    { scope },
  )
}
