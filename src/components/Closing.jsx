import { wedding } from '../data/wedding'
import Reveal from './Reveal'

export default function Closing() {
  return (
    <footer className="closing" id="closing">
      <Reveal className="closing__inner">
        <p className="closing__kicker label">A Closing Statement</p>

        <blockquote className="closing__quote display">
          <span className="closing__mark" aria-hidden="true">
            “
          </span>
          {wedding.quote.text}
        </blockquote>

        <p className="closing__author label">— {wedding.quote.author}</p>

        <p className="closing__line">
          Before the day, find us{' '}
          <a href={wedding.contacts.instagramUrl} target="_blank" rel="noreferrer">
            {wedding.contacts.instagram}
          </a>
          ; after it, write to{' '}
          <a href={`mailto:${wedding.contacts.email}`}>{wedding.contacts.email}</a>. We read everything,
          eventually.
        </p>
      </Reveal>

      <div className="closing__end">
        <span className="closing__monogram display">N·E</span>
        <span className="label">{wedding.date.display}</span>
        <span className="label closing__end-place">
          {wedding.place.venue} · {wedding.place.region}
        </span>
      </div>
    </footer>
  )
}
