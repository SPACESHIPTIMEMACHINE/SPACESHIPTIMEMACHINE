import { useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding'

const STORAGE_KEY = 'luminous-union-rsvp'

function readSaved() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const EMPTY = { name: '', attending: 'yes', guests: '2', diet: '', email: '', note: '' }

export default function RsvpModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY)
  const [saved, setSaved] = useState(null)
  const [mode, setMode] = useState('form')
  const [error, setError] = useState('')
  const panelRef = useRef(null)
  const firstRef = useRef(null)
  const restoreRef = useRef(null)

  useEffect(() => {
    const existing = readSaved()
    if (existing) {
      setForm({ ...EMPTY, ...existing })
      setSaved(existing)
      setMode('done')
    }
  }, [])

  useEffect(() => {
    if (!open) return
    restoreRef.current = document.activeElement
    const timer = window.setTimeout(() => {
      const target = mode === 'form' ? firstRef.current : panelRef.current?.querySelector('.rsvp__close')
      target?.focus()
    }, 80)

    const onKey = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
      restoreRef.current?.focus?.()
    }
  }, [open, mode, onClose])

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) {
      setError('Please add your name, so the couple knows who is replying.')
      firstRef.current?.focus()
      return
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
      setError('Please add an email address, so the couple can reach you.')
      return
    }
    const record = { ...form, submittedAt: new Date().toISOString() }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record))
    } catch {
      /* private browsing: the reply still works, it just is not kept */
    }
    setSaved(record)
    setMode('done')
    setError('')
  }

  const amend = () => {
    setForm({ ...EMPTY, ...(saved || {}) })
    setMode('form')
  }

  const mailtoHref = saved
    ? `mailto:${wedding.contacts.email}?subject=${encodeURIComponent(
        `A reply from ${saved.name}`
      )}&body=${encodeURIComponent(
        [
          `My name is ${saved.name} and I am ${
            saved.attending === 'yes' ? `delighted to join (${saved.guests} of us)` : 'regretfully unable to join'
          }.`,
          saved.attending === 'yes'
            ? `Dietary needs and notes: ${saved.diet || '—'}`
            : `A note for the couple: ${saved.note || '—'}`,
          `You can reach me at ${saved.email}.`,
        ].join('\n\n')
      )}`
    : '#'

  return (
    <div className={`rsvp ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="rsvp__scrim" onClick={onClose} aria-hidden="true" />

      <div className="rsvp__panel" role="dialog" aria-modal="true" aria-labelledby="rsvp-title" ref={panelRef}>
        <button className="rsvp__close" type="button" onClick={onClose} aria-label="Close the reply form">
          <span aria-hidden="true">✕</span>
        </button>

        {mode === 'form' ? (
          <form className="rsvp__form" onSubmit={submit} noValidate>
            <p className="label">Kindly reply by {wedding.date.rsvpBy}</p>
            <h2 className="rsvp__title display" id="rsvp-title">
              A reply, <em>in your own words.</em>
            </h2>

            <p className="rsvp__sentence">
              My name is{' '}
              <input
                ref={firstRef}
                className="rsvp__inline"
                name="name"
                value={form.name}
                onChange={update('name')}
                placeholder="your name"
                aria-label="Your name"
                autoComplete="name"
              />{' '}
              and I am{' '}
              <span className="rsvp__choice">
                <label className={`rsvp__opt ${form.attending === 'yes' ? 'is-on' : ''}`}>
                  <input
                    type="radio"
                    name="attending"
                    value="yes"
                    checked={form.attending === 'yes'}
                    onChange={() => setForm((current) => ({ ...current, attending: 'yes' }))}
                  />
                  <span>delighted</span>
                </label>
                <span className="rsvp__slash" aria-hidden="true">/</span>
                <label className={`rsvp__opt ${form.attending === 'no' ? 'is-on' : ''}`}>
                  <input
                    type="radio"
                    name="attending"
                    value="no"
                    checked={form.attending === 'no'}
                    onChange={() => setForm((current) => ({ ...current, attending: 'no' }))}
                  />
                  <span>regretfully unable</span>
                </label>
              </span>{' '}
              to join the celebration on the twelfth of June.
            </p>

            {form.attending === 'yes' ? (
              <p className="rsvp__sentence rsvp__sentence--small">
                We will be{' '}
                <input
                  className="rsvp__inline rsvp__inline--num"
                  value={form.guests}
                  onChange={update('guests')}
                  inputMode="numeric"
                  aria-label="Number of guests in your party"
                />{' '}
                of us, and you should know:{' '}
                <input
                  className="rsvp__inline rsvp__inline--wide"
                  value={form.diet}
                  onChange={update('diet')}
                  placeholder="dietary needs, a song, anything"
                  aria-label="Dietary needs or notes"
                />
              </p>
            ) : (
              <p className="rsvp__sentence rsvp__sentence--small">
                We will miss you. If you would like to send a word:{' '}
                <input
                  className="rsvp__inline rsvp__inline--wide"
                  value={form.note}
                  onChange={update('note')}
                  placeholder="a note for the couple"
                  aria-label="A note for the couple"
                />
              </p>
            )}

            <p className="rsvp__sentence rsvp__sentence--small">
              You can reach me at{' '}
              <input
                type="email"
                className="rsvp__inline rsvp__inline--email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@email.com"
                aria-label="Email address"
                autoComplete="email"
              />{' '}
              with anything else.
            </p>

            {error ? (
              <p className="rsvp__error" role="alert">
                {error}
              </p>
            ) : null}

            <div className="rsvp__actions">
              <button type="submit" className="rsvp__submit">
                Send my reply <span aria-hidden="true">→</span>
              </button>
              <p className="rsvp__fine label">Saved on this device · a copy can be emailed to the couple</p>
            </div>
          </form>
        ) : (
          <div className="rsvp__done">
            <p className="label">Reply recorded</p>
            <h2 className="rsvp__title display" id="rsvp-title">
              Thank you, {saved?.name || 'friend'}.
            </h2>
            <p className="rsvp__lede">
              {saved?.attending === 'yes'
                ? `We have ${saved?.guests || 'you'} of you at the table${
                    saved?.diet ? `, and we have noted: ${saved.diet}.` : '.'
                  }`
                : 'We are sorry you cannot be there — we will keep a glass raised for you.'}
            </p>
            <p className="rsvp__fine label">Stored on this device. Send it on so it reaches the couple.</p>
            <div className="rsvp__actions">
              <a className="rsvp__submit" href={mailtoHref}>
                Email our reply <span aria-hidden="true">→</span>
              </a>
              <button type="button" className="rsvp__amend" onClick={amend}>
                Amend my reply
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
