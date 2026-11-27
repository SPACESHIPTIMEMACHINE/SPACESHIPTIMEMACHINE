import { useEffect, useRef, useState } from 'react'
import Cursor from './Cursor'

const RAIL = [
  { id: 'top', label: 'The Union' },
  { id: 'union', label: 'The Invitation' },
  { id: 'story', label: 'The Story' },
  { id: 'day', label: 'The Day' },
  { id: 'closing', label: 'The Closing' },
]

const NAV = [
  { id: 'top', label: 'The Union', num: '01' },
  { id: 'union', label: 'The Invitation', num: '02' },
  { id: 'story', label: 'The Story', num: '03' },
  { id: 'day', label: 'The Day', num: '04' },
  { id: 'closing', label: 'The Closing', num: '05' },
]

export default function Chrome({ active, navOpen, onToggleNav, onCloseNav, onRsvp }) {
  const [solid, setSolid] = useState(false)
  const firstLink = useRef(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!navOpen) return
    firstLink.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') onCloseNav()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [navOpen, onCloseNav])

  const activeLabel = RAIL.find((section) => section.id === active)?.label ?? 'The Union'

  return (
    <>
      <header className={`chrome ${solid ? 'is-solid' : ''}`}>
        <a className="monogram" href="#top" aria-label="Noor and Elias — back to the top">
          <span className="monogram__mark display">
            N<span className="monogram__dot">·</span>E
          </span>
          <span className="monogram__sub label">The Luminous Union</span>
        </a>

        <button
          className="compass"
          type="button"
          aria-expanded={navOpen}
          aria-controls="site-nav"
          onClick={onToggleNav}
        >
          <span className="compass__glyph" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="12" cy="12" r="10" />
              <path d="M15.5 8.5 13 13l-4.5 2.5L11 11z" />
            </svg>
          </span>
          <span className="label">{navOpen ? 'Close' : 'Compass'}</span>
        </button>
      </header>

      <nav
        id="site-nav"
        className={`nav ${navOpen ? 'is-open' : ''}`}
        aria-label="Sections"
        aria-hidden={!navOpen}
      >
        <div className="nav__inner">
          <p className="label">Contents</p>
          <ul className="nav__list">
            {NAV.map((item, index) => (
              <li key={item.id} style={{ '--i': index }}>
                <a
                  ref={index === 0 ? firstLink : null}
                  href={`#${item.id}`}
                  onClick={onCloseNav}
                  tabIndex={navOpen ? 0 : -1}
                >
                  <span className="nav__num label">{item.num}</span>
                  <span className="nav__word display">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="nav__foot">
            <p className="label">12 June 2027 · Comporta</p>
            <button
              className="nav__rsvp"
              type="button"
              onClick={onRsvp}
              tabIndex={navOpen ? 0 : -1}
            >
              Reply to the invitation <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="rail" aria-hidden="true">
        {RAIL.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`rail__dot ${active === section.id ? 'is-on' : ''}`}
            tabIndex={-1}
          >
            <span className="rail__label label">{section.label}</span>
            <span className="rail__mark" />
          </a>
        ))}
      </div>

      <Cursor label={activeLabel} />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
