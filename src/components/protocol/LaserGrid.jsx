import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useLoop } from '../../lib/useMotion'

const COLS = 14
const ROWS = 14
const GAP = 400 / COLS
const SWEEP = 3.2 // seconds, top to bottom
const rows = Array.from({ length: ROWS }, (_, i) => i)
const cols = Array.from({ length: COLS }, (_, i) => i)

// A horizontal laser sweeps a field of dots; each row lights up as it passes.
export default function LaserGrid({ playing }) {
  const root = useRef(null)

  useLoop(
    root,
    () => {
      const tl = gsap.timeline({ repeat: -1, yoyo: true })
      tl.fromTo('[data-laser]', { y: 0 }, { y: 400, duration: SWEEP, ease: 'none' }, 0)
      gsap.utils.toArray('[data-row]').forEach((row, i) => {
        const at = ((i + 0.5) / ROWS) * SWEEP
        tl.to(row, { opacity: 1, duration: 0.1, ease: 'none' }, Math.max(0, at - 0.1))
        tl.to(row, { opacity: 0.25, duration: 0.6, ease: 'none' }, at)
      })
      return tl
    },
    playing,
  )

  return (
    <svg ref={root} viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      {rows.map((r) => (
        <g key={r} data-row fill="#FAF8F5" opacity="0.25">
          {cols.map((c) => (
            <circle key={c} cx={(c + 0.5) * GAP} cy={(r + 0.5) * GAP} r="3" />
          ))}
        </g>
      ))}
      {/* Rests mid-grid when motion is reduced. */}
      <g data-laser transform="translate(0 200)">
        <line x1="0" x2="400" y1="0" y2="0" stroke="#C9A84C" strokeWidth="14" strokeOpacity="0.18" strokeLinecap="round" />
        <line x1="0" x2="400" y1="0" y2="0" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}
