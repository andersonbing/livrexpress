import { useRef, useState } from 'react'
import { EASE, gsap } from '../../lib/gsap'
import { useLanguage } from '../../lib/language'
import { useLoop, useOnScreen } from '../../lib/useMotion'

const picks = [3, 5, 1] // days the cursor visits, one per loop

// Where the cursor tip lands, measured from the demo's own box: low enough not to cover the label.
const aim = (el) => ({ x: el.offsetLeft + el.offsetWidth * 0.6, y: el.offsetTop + el.offsetHeight * 0.68 })

export default function Scheduler() {
  const { days, save, saved: savedLabel, prefix } = useLanguage().t.features.scheduler
  const root = useRef(null)
  const cursor = useRef(null)
  const button = useRef(null)
  const cells = useRef([])
  // Starts saved: that is the reduced-motion state.
  const [state, setState] = useState({ day: picks[0], saved: true })

  useLoop(
    root,
    () => {
      let turn = 0
      const day = () => picks[turn % picks.length]
      const cell = () => cells.current[day()]
      const home = () => ({ x: root.current.offsetWidth * 0.85, y: root.current.offsetHeight - 12 })

      setState({ day: null, saved: false })

      // Function-based values plus repeatRefresh re-measure every loop, so resizing is safe.
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.4,
        repeatRefresh: true,
        defaults: { ease: EASE.morph },
        onRepeat: () => {
          turn += 1
          setState({ day: null, saved: false })
        },
      })

      tl.set(cursor.current, { x: () => home().x, y: () => home().y, scale: 1, autoAlpha: 0 })
        .to(cursor.current, { autoAlpha: 1, duration: 0.3 })
        .to(cursor.current, { x: () => aim(cell()).x, y: () => aim(cell()).y, duration: 1 })
        .to(cursor.current, { scale: 0.95, duration: 0.12 })
        .call(() => setState({ day: day(), saved: false }))
        .call(() => press(cell()), null, '<')
        .to(cursor.current, { scale: 1, duration: 0.15 })
        .to(
          cursor.current,
          { x: () => aim(button.current).x, y: () => aim(button.current).y, duration: 0.9 },
          '+=0.35',
        )
        .to(cursor.current, { scale: 0.95, duration: 0.12 })
        .call(() => setState({ day: day(), saved: true }))
        .call(() => press(button.current), null, '<')
        .to(cursor.current, { scale: 1, duration: 0.15 })
        .to(cursor.current, { autoAlpha: 0, duration: 0.3 }, '+=0.2')
        .to({}, { duration: 1.4 })

      function press(el) {
        gsap.fromTo(el, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: EASE.enter, overwrite: true })
      }

      return tl
    },
    useOnScreen(root),
  )

  return (
    <div
      ref={root}
      aria-hidden="true"
      data-demo="scheduler"
      className="pointer-events-none relative flex h-48 select-none flex-col justify-between"
    >
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((name, i) => (
          <div
            key={name}
            ref={(el) => {
              cells.current[i] = el
            }}
            data-active={state.day === i}
            className={`grid h-20 place-items-center rounded-full border text-sm font-semibold transition-colors duration-300 ${
              state.day === i
                ? 'border-champagne bg-champagne text-obsidian'
                : 'border-slate/10 bg-white text-slate/70'
            }`}
          >
            {name[0]}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 pb-2">
        <span className="font-mono text-xs text-slate/80">
          {prefix} {state.day === null ? '…' : days[state.day]}
        </span>
        <span
          ref={button}
          data-saved={state.saved}
          className={`grid h-11 w-24 place-items-center rounded-full text-sm font-semibold transition-colors duration-300 ${
            state.saved ? 'bg-champagne text-obsidian' : 'bg-obsidian text-ivory'
          }`}
        >
          {state.saved ? savedLabel : save}
        </span>
      </div>
      <svg
        ref={cursor}
        data-cursor
        viewBox="0 0 24 24"
        className="invisible absolute left-0 top-0 z-10 h-6 w-6 drop-shadow-md"
      >
        <path d="M2 2l7.5 19 2.8-7.7L20 10.5z" fill="#0D0D12" stroke="#FAF8F5" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
