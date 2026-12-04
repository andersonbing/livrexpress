import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useLoop } from '../../lib/useMotion'

const PATH =
  'M0 200H50l10-14 12 14h18l8 12 16-112 18 172 12-72h22l12-20 14 20h38l10-14 12 14h18l8 12 16-112 18 172 12-72h22l12-20 14 20h23'

// A pulse travels along an ECG trace using stroke-dashoffset.
export default function Waveform({ playing }) {
  const root = useRef(null)

  useLoop(
    root,
    () =>
      gsap
        .timeline({ repeat: -1 })
        // GSAP rounds to whole pixels, so the path is measured in 1000 units, not 1.
        .fromTo('[data-pulse]', { strokeDashoffset: 350 }, { strokeDashoffset: -1000, duration: 2.6, ease: 'none' }),
    playing,
  )

  const line = { d: PATH, stroke: '#C9A84C', strokeLinecap: 'round', strokeLinejoin: 'round' }

  return (
    <svg ref={root} viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <path {...line} strokeWidth="2" strokeOpacity="0.3" />
      <path {...line} data-pulse pathLength="1000" strokeWidth="4" strokeDasharray="350 2000" strokeDashoffset="-300" />
    </svg>
  )
}
