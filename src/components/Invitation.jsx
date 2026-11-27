import { wedding } from '../data/wedding'
import Reveal from './Reveal'

export default function Invitation() {
  return (
    <section className="invite section" id="union" aria-labelledby="invite-title">
      <div className="invite__grid">
        <Reveal className="invite__aside">
          <p className="label">The Invitation</p>
          <span className="invite__rule rule-v" aria-hidden="true" />
        </Reveal>

        <Reveal as="p" className="invite__lede" id="invite-title" delay={80}>
          You are invited to witness a vow — and to stay for the long table that follows it.
        </Reveal>

        <Reveal as="div" className="invite__date display" delay={140}>
          <span>12</span>
          <span className="invite__sep" aria-hidden="true">·</span>
          <span>06</span>
          <span className="invite__sep" aria-hidden="true">·</span>
          <span>27</span>
          <span className="sr-only">{wedding.date.display}</span>
        </Reveal>

        <Reveal as="dl" className="invite__facts" delay={200}>
          <div>
            <dt className="label">Where</dt>
            <dd>
              {wedding.place.venue}
              <br />
              {wedding.place.region}
            </dd>
          </div>
          <div>
            <dt className="label">When</dt>
            <dd>
              {wedding.date.display}
              <br />
              Sixteen hundred hours
            </dd>
          </div>
          <div>
            <dt className="label">Reply</dt>
            <dd>
              Kindly, by
              <br />
              {wedding.date.rsvpBy}
            </dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
