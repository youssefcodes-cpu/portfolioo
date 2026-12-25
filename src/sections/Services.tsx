import { services } from '../data/services.ts'

export function Services() {
  return (
    <section className="services section" id="services" data-reveal>
      <div className="services-heading">
        <p>WHAT WE DO</p>
        <h2>From first idea to final detail.</h2>
      </div>
      <div className="service-list">
        {services.map((service) => (
          <article className="service" key={service.number} data-reveal>
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
            <span className="service-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  )
}
