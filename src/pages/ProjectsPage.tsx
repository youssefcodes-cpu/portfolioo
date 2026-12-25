import { ProjectImage } from '../components/ProjectImage.tsx'
import { projects } from '../data/projects.ts'
import { site } from '../data/site.ts'

export function ProjectsPage() {
  return (
    <main className="projects-page">
      <header className="projects-header">
        <a className="projects-brand" href="/#stage" aria-label="Y&A DEVSTUDIO home">{site.name}</a>
        <a className="projects-back" href="/#portfolio">← BACK TO WORK</a>
      </header>
      <section className="projects-index">
        <div className="projects-index-heading">
          <p>ARCHIVE / 2025—26</p>
          <h1>ALL PROJECTS</h1>
        </div>
        <div className="projects-index-grid">
          {projects.map((project) => (
            <article className="project-index-card" key={project.name}>
              <a className="block" href={project.link} target="_blank" rel="noopener noreferrer">
                <div className="project-index-image">
                  <ProjectImage project={project} />
                </div>
                <div className="project-index-meta">
                  <h2>{project.name}</h2>
                  <p>{project.type}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
      <footer className="projects-footer">
        <p>{site.name}</p>
        <a href={`mailto:${site.email}`}>START A PROJECT ↗</a>
      </footer>
    </main>
  )
}
