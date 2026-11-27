import { useEffect, useRef } from 'react'
import { wedding } from '../data/wedding'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const update = () => {
      raf = 0
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight))
      el.style.setProperty('--hero-p', progress.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <div className="hero__top">
        <p className="label">The Wedding of</p>
        <p className="label">{wedding.date.short}</p>
      </div>

      <div className="hero__stage">
        <div className="hero__rule" aria-hidden="true" />

        <figure className="hero__figure">
          <img
            className="photo"
            src="/images/hero-portrait.jpg"
            alt="A bride in a white dress standing beside a tall window in soft daylight"
            width="1400"
            height="2343"
            fetchpriority="high"
          />
        </figure>

        <h1 className="hero__names display" id="hero-title">
          <span className="hero__name hero__name--one">{wedding.couple.one}</span>
          <span className="hero__name hero__name--two italic">{wedding.couple.two}</span>
        </h1>

        <div className="hero__manifesto">
          <p className="label">Manifesto</p>
          <div className="hero__manifesto-text">
            {wedding.manifesto.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__foot">
        <p className="label">{wedding.date.display}</p>
        <a className="hero__cue" href="#union">
          <span className="label">Scroll</span>
          <span className="hero__cue-line" aria-hidden="true" />
        </a>
        <p className="label hero__foot-place">{wedding.place.venue} · {wedding.place.region}</p>
      </div>
    </section>
  )
}
