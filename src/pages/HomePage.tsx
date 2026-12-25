import { useEffect } from 'react'
import { useReveal } from '../hooks/useReveal.ts'
import { About } from '../sections/About.tsx'
import { Contact } from '../sections/Contact.tsx'
import { Hero } from '../sections/Hero.tsx'
import { Process } from '../sections/Process.tsx'
import { Services } from '../sections/Services.tsx'
import { Work } from '../sections/Work.tsx'

export function HomePage() {
  useReveal()

  // The content is rendered by JS, so the browser cannot jump to /#section on its own.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip-link" href="#about">SKIP TO CONTENT</a>
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Process />
      </main>
      <Contact />
    </>
  )
}
