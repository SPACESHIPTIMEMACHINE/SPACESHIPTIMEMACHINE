import { useCallback, useEffect, useState } from 'react'
import Chrome from './components/Chrome'
import Hero from './components/Hero'
import Invitation from './components/Invitation'
import Story from './components/Story'
import Itinerary from './components/Itinerary'
import Closing from './components/Closing'
import RsvpModal from './components/RsvpModal'
import useActiveSection from './hooks/useActiveSection'

const SECTION_IDS = ['top', 'union', 'story', 'day', 'closing']

export default function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [rsvpOpen, setRsvpOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  const openRsvp = useCallback(() => {
    setNavOpen(false)
    setRsvpOpen(true)
  }, [])
  const closeRsvp = useCallback(() => setRsvpOpen(false), [])
  const toggleNav = useCallback(() => setNavOpen((value) => !value), [])
  const closeNav = useCallback(() => setNavOpen(false), [])

  useEffect(() => {
    const locked = navOpen || rsvpOpen
    document.body.classList.toggle('is-locked', locked)
    return () => document.body.classList.remove('is-locked')
  }, [navOpen, rsvpOpen])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Chrome
        active={active}
        navOpen={navOpen}
        onToggleNav={toggleNav}
        onCloseNav={closeNav}
        onRsvp={openRsvp}
      />

      <main id="main">
        <Hero />
        <Invitation />
        <Story />
        <Itinerary />
      </main>

      <Closing />

      <button
        className={`rsvp-fab ${navOpen || rsvpOpen ? 'is-away' : ''}`}
        type="button"
        onClick={openRsvp}
      >
        RSVP
      </button>

      <RsvpModal open={rsvpOpen} onClose={closeRsvp} />
    </>
  )
}
