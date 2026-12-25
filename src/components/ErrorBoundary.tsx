import { Component, type ErrorInfo, type ReactNode } from 'react'
import { site } from '../data/site.ts'

interface Props {
  children: ReactNode
}

interface State {
  failed: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error, info.componentStack)
  }

  render(): ReactNode {
    if (!this.state.failed) return this.props.children
    return (
      <main className="projects-page" role="alert">
        <div className="projects-index">
          <h1 className="text-4xl font-black">SOMETHING WENT WRONG.</h1>
          <p className="mt-6">Reload the page, or email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </main>
    )
  }
}
