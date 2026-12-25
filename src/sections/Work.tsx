import { ProjectImage } from '../components/ProjectImage.tsx'
import { projects } from '../data/projects.ts'

export function Work() {
  return (
    <section className="work section" id="portfolio" data-reveal>
      <div className="section-heading">
        <h2>PROJECTS</h2>
      </div>
      <div className="project-grid">
        {projects.slice(0, 3).map((project, index) => (
          <a className={`project project-${index + 1}`} href={project.link} target="_blank" rel="noopener noreferrer" key={project.name} data-reveal>
            <div className="project-image">
              <ProjectImage project={project} />
              <span>VIEW PROJECT ↗</span>
            </div>
            <div className="project-meta">
              <h3>{project.name}</h3>
              <p>{project.type}</p>
            </div>
          </a>
        ))}
      </div>
      <a className="projects-note" href="/projects" data-reveal>
        SEE ALL PROJECTS <span>↗</span>
      </a>
    </section>
  )
}
