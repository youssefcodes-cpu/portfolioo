import { StrictMode, type ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { ErrorBoundary } from '../components/ErrorBoundary.tsx'
import { HomePage } from '../pages/HomePage.tsx'
import { ProjectsPage } from '../pages/ProjectsPage.tsx'

const render = (page: ReactNode): string =>
  renderToString(
    <StrictMode>
      <ErrorBoundary>{page}</ErrorBoundary>
    </StrictMode>,
  )

export const pages: Record<string, () => string> = {
  'index.html': () => render(<HomePage />),
  'projects.html': () => render(<ProjectsPage />),
}
