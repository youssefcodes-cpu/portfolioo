import { site } from '../data/site.ts'

export function Contact() {
  return (
    <footer className="contact section" id="contact" data-reveal>
      <p className="contact-kicker">NEXT PROJECT</p>
      <h2>LET'S MAKE<br />IT REAL.</h2>
      <a className="contact-link" href={site.whatsapp} target="_blank" rel="noopener noreferrer">LET'S TALK <span>↗</span></a>
      <a className="contact-link ml-8" href={`mailto:${site.email}`}>EMAIL US <span>↗</span></a>
      <div className="footer-bottom">
        <p>Y&A DEVSTUDIO</p>
        <p>Powered by Youssef and Anas</p>
        <a href="#stage">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
