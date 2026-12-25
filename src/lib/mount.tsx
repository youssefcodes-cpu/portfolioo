import { StrictMode, type ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { ErrorBoundary } from '../components/ErrorBoundary.tsx'
import '../styles/index.css'

export function mount(page: ReactNode): void {
  const root = document.getElementById('root')
  if (!root) throw new Error('Missing #root element')
  const app = (
    <StrictMode>
      <ErrorBoundary>{page}</ErrorBoundary>
    </StrictMode>
  )
  // Production HTML is prerendered (scripts/prerender.mjs); the dev server serves an empty root.
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
