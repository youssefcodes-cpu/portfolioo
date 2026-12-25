import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { navColumns } from '../data/navigation.ts'
import { currentLayout } from '../lib/media.ts'

export function Nav() {
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    // Wait a frame: the links are still `visibility: hidden` until the open class applies.
    const frame = requestAnimationFrame(() => linksRef.current?.querySelector('a')?.focus({ preventScroll: true }))
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const toggle = () => {
    if (open) buttonRef.current?.focus()
    setOpen(!open)
  }

  const onLinkClick = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest('a') && currentLayout() !== 'desktop') setOpen(false)
  }

  return (
    <nav ref={navRef} className={`nav${open ? ' is-open' : ''}`} aria-label="Main">
      <button ref={buttonRef} className="menu-btn" type="button" aria-expanded={open} aria-controls="navLinks" onClick={toggle}>
        <i aria-hidden="true" />
        <span className="menu-label">{open ? 'CLOSE' : 'MENU'}</span>
      </button>
      <div ref={linksRef} className="nav-links" id="navLinks" onClick={onLinkClick}>
        {navColumns.map((column) => (
          <ul className="col" key={column.left} style={{ left: `calc(${column.left} * var(--u))`, top: `calc(${column.top} * var(--u))` }}>
            {column.links.map((link) => (
              <li key={link.label}>
                <a href={`#${link.target}`} style={{ '--ls': link.spacing }}>{link.label}</a>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="tagline">FREELANCE WEB DEVELOPMENT</p>
      <a className="cta" href="#contact">
        <svg viewBox="0 0 9 9" aria-hidden="true">
          <path d="M1.6 .4V6H6.2" fill="none" stroke="currentColor" strokeWidth="1.35" />
          <path d="M5.6 3.6 8.6 6 5.6 8.4Z" fill="currentColor" />
        </svg>
        <span>
          <b style={{ letterSpacing: 'calc(-1.877 * var(--cu))' }}>GET</b>{' '}
          <b style={{ letterSpacing: 'calc(-1.519 * var(--cu))' }}>A</b>{' '}
          <b style={{ letterSpacing: 'calc(-0.564 * var(--cu))' }}>WEBSITE</b>
        </span>
      </a>
    </nav>
  )
}
