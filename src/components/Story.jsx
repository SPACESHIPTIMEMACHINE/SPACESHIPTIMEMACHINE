import { useEffect, useRef } from 'react'
import { wedding } from '../data/wedding'

export default function Story() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const counterRef = useRef(null)
  const chapters = wedding.chapters

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const narrow = window.matchMedia('(max-width: 900px)')
    let raf = 0

    const update = () => {
      raf = 0

      if (narrow.matches) {
        track.style.transform = ''
        section.style.height = ''
        return
      }

      const total = section.offsetHeight - window.innerHeight
      const progress = total > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total)) : 0
      const distance = Math.max(0, track.scrollWidth - window.innerWidth)

      track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`
      section.style.setProperty('--story-p', progress.toFixed(4))

      if (counterRef.current) {
        const index = Math.min(chapters.length, Math.round(progress * (chapters.length - 1)) + 1)
        counterRef.current.textContent = String(index).padStart(2, '0')
      }
    }

    // Pin length follows the real track width so the horizontal travel is 1:1
    // with the vertical scroll on any screen size.
    const measure = () => {
      if (narrow.matches) {
        section.style.height = ''
      } else {
        const distance = Math.max(0, track.scrollWidth - window.innerWidth)
        section.style.height = `${window.innerHeight + distance}px`
      }
      update()
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onResize = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    narrow.addEventListener('change', measure)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      narrow.removeEventListener('change', measure)
      cancelAnimationFrame(raf)
    }
  }, [chapters.length])

  return (
    <section
      className="story"
      id="story"
      ref={sectionRef}
      style={{ '--n': chapters.length }}
      aria-labelledby="story-title"
    >
      <div className="story__pin">
        <header className="story__head">
          <div>
            <p className="label">The Story</p>
            <h2 id="story-title" className="story__title display">
              Four chapters, <em>in passing</em>
            </h2>
          </div>
          <p className="story__count label">
            <span ref={counterRef}>01</span> / {String(chapters.length).padStart(2, '0')}
          </p>
        </header>

        <div className="story__viewport">
          <div className="story__track" ref={trackRef}>
            {chapters.map((chapter, index) => (
              <article className="chapter" key={chapter.id}>
                <span className="chapter__watermark display" aria-hidden="true">
                  {chapter.date}
                </span>
                <figure className="chapter__figure">
                  <img
                    className="photo"
                    src={chapter.image}
                    alt={chapter.alt}
                    width="1400"
                    height="933"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </figure>
                <div className="chapter__body">
                  <p className="label">Chapter {chapter.id}</p>
                  <h3 className="chapter__title display">{chapter.title}</h3>
                  <p className="chapter__text">{chapter.text}</p>
                  <span className="chapter__date label">{chapter.date}</span>
                </div>
              </article>
            ))}

            <div className="story__end">
              <p className="label">And then —</p>
              <p className="story__end-line display">the rest of it.</p>
            </div>
          </div>
        </div>

        <footer className="story__foot">
          <div className="story__bar" aria-hidden="true">
            <span />
          </div>
          <p className="label story__hint">Scroll to travel</p>
          <p className="label story__hint-mobile">Swipe →</p>
        </footer>
      </div>
    </section>
  )
}
