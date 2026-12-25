import { useRef } from 'react'
import heroVideo from '../assets/hero-source.mp4'
import { Nav } from '../components/Nav.tsx'
import { Wordmark } from '../components/Wordmark.tsx'
import { useEntrance } from '../hooks/useEntrance.ts'
import { useHeroLayout } from '../hooks/useHeroLayout.ts'

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const bandRef = useRef<HTMLElement>(null)
  useHeroLayout(stageRef, videoRef, bandRef)
  useEntrance(stageRef)

  return (
    <div ref={stageRef} className="stage" id="stage">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <video ref={videoRef} className="photo" width="1920" height="1080" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" disablePictureInPicture>
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="lift" aria-hidden="true" />
      <div className="shade" aria-hidden="true" />
      <header ref={bandRef} className="band" aria-label="Y&A DEVSTUDIO">
        <span className="band-top" />
        <span />
        <h1>
          <span className="sr">Y&A DEVSTUDIO — Web design and development in Tunisia</span>
          <Wordmark />
        </h1>
        <span />
        <span className="band-bot" />
      </header>
      <Nav />
      <section className="copy" aria-label="Introduction">
        <p className="headline">YOUR BUSINESS NEEDS A BETTER WEBSITE</p>
      </section>
    </div>
  )
}
