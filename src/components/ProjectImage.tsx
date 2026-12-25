import type { Project } from '../data/projects.ts'

export function ProjectImage({ project }: { project: Project }) {
  return <img src={project.image} alt={`${project.name} website preview`} width="1916" height="969" loading="lazy" decoding="async" />
}
