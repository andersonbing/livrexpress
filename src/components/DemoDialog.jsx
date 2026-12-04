import { useEffect, useRef } from 'react'
import { EASE, gsap } from '../lib/gsap'
import { useLanguage } from '../lib/language'
import Button from './Button'

const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'])

// Native modal dialog: the browser handles focus trapping, Escape and focus return.
export default function DemoDialog({ open, onClose }) {
  const { demo } = useLanguage().t
  const dialog = useRef(null)

  useEffect(() => {
    if (!open) return
    const el = dialog.current
    if (!el.open) el.showModal()
    const ctx = gsap.context(() => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(el, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: EASE.enter })
      })
    })

    // Hold the page still without hiding its scrollbar, which would shift the layout.
    // On very small screens the dialog itself may need to scroll, so let it.
    const hold = (event) => {
      if (event.type === 'keydown' && !SCROLL_KEYS.has(event.key)) return
      if (el.scrollHeight <= el.clientHeight) event.preventDefault()
    }
    const events = ['wheel', 'touchmove', 'keydown']
    // Backstop: browsers occasionally scroll before asking the handlers above.
    const heldAt = window.scrollY
    const putBack = () => {
      if (Math.abs(window.scrollY - heldAt) > 1) window.scrollTo(0, heldAt)
    }
    window.addEventListener('scroll', putBack)
    events.forEach((name) => window.addEventListener(name, hold, { passive: false }))

    return () => {
      events.forEach((name) => window.removeEventListener(name, hold))
      window.removeEventListener('scroll', putBack)
      ctx.revert()
    }
  }, [open])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="demo-title"
      aria-describedby="demo-body"
      onClose={onClose}
      // A click on the dialog box itself, not its content, is a click on the backdrop.
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[2rem] bg-ivory p-0 text-slate shadow-2xl backdrop:bg-obsidian/70 backdrop:backdrop-blur-sm"
    >
      <div className="p-8 sm:p-10">
        <h2 id="demo-title" className="text-2xl font-bold tracking-tight text-obsidian">
          {demo.title}
        </h2>
        <p id="demo-body" className="mt-3 leading-relaxed">
          {demo.body}
        </p>
        <Button variant="onLight" className="mt-8" onClick={() => dialog.current.close()}>
          {demo.close}
        </Button>
      </div>
    </dialog>
  )
}
