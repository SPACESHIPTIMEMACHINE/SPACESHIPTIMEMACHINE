import { useState } from 'react'
import { wedding } from '../data/wedding'
import Reveal from './Reveal'
import VenueMap from './VenueMap'

export default function Itinerary() {
  const [openId, setOpenId] = useState(wedding.itinerary[1].id)

  return (
    <section className="itinerary section" id="day" aria-labelledby="day-title">
      <Reveal className="itinerary__head">
        <div className="itinerary__heading-wrap">
          <p className="label">The Day</p>
          <h2 id="day-title" className="itinerary__heading display">
            Itinerary
          </h2>
        </div>
        <p className="itinerary__note">
          Four moments across one long weekend. Open any of them for the address, the dress,
          and a map worth folding.
        </p>
      </Reveal>

      <ul className="itinerary__list">
        {wedding.itinerary.map((item) => {
          const isOpen = openId === item.id
          return (
            <li key={item.id} className={`itin__row ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="itin__toggle"
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="itin__time label">
                  {item.day}
                  <br />
                  {item.time}
                </span>
                <span className="itin__title display" id={`title-${item.id}`}>
                  {item.title}
                </span>
                <span className="itin__place label">{item.place}</span>
                <span className="itin__sign" aria-hidden="true">
                  {isOpen ? '–' : '+'}
                </span>
              </button>

              <div className="itin__panel" id={`panel-${item.id}`} role="region" aria-labelledby={`title-${item.id}`}>
                <div>
                  <div className="itin__inner">
                    <p className="itin__text">{item.text}</p>

                    <dl className="itin__meta">
                      <div>
                        <dt className="label">Dress</dt>
                        <dd className="itin__dress">{item.dress}</dd>
                      </div>
                      <div>
                        <dt className="label">Find it</dt>
                        <dd>
                          {item.address}
                          <a
                            className="itin__maplink"
                            href={wedding.place.maps}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Open in Maps <span aria-hidden="true">↗</span>
                          </a>
                        </dd>
                      </div>
                    </dl>

                    <VenueMap label={item.place} />
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
