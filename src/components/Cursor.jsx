import { useEffect, useRef } from 'react'

/**
 * A soft, blurred shadow that trails the cursor and names the section you are
 * reading — the quiet "inspection" layer of the page. Desktop pointers only,
 * and never with reduced motion.
 */
export default function Cursor({ label }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduced.matches) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let targetX = x
    let targetY = y
    let raf = 0
    let visible = false

    const tick = () => {
      raf = 0
      x += (targetX - x) * 0.14
      y += (targetY - y) * 0.14
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (Math.abs(targetX - x) > 0.2 || Math.abs(targetY - y) > 0.2) {
        raf = requestAnimationFrame(tick)
      }
    }

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!visible) {
        visible = true
        el.classList.add('is-visible')
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onLeave = () => {
      visible = false
      el.classList.remove('is-visible')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span className="cursor__label">{label}</span>
    </div>
  )
}
