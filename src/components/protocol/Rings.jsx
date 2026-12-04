import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useLoop } from '../../lib/useMotion'

const ticks = Array.from({ length: 60 }, (_, i) => i)
const teeth = Array.from({ length: 24 }, (_, i) => i)

// Concentric rings, like the back of a watch movement.
export default function Rings({ playing }) {
  const root = useRef(null)

  useLoop(
    root,
    () => {
      const spin = (target, rotation, duration) =>
        [target, { rotation, svgOrigin: '200 200', duration, ease: 'none', repeat: -1 }]
      return gsap
        .timeline()
        .to(...spin('[data-ring=outer]', 360, 60), 0)
        .to(...spin('[data-ring=middle]', -360, 36), 0)
        .to(...spin('[data-ring=inner]', 360, 18), 0)
    },
    playing,
  )

  return (
    <svg ref={root} viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <g data-ring="outer" stroke="#0D0D12">
        <circle cx="200" cy="200" r="180" strokeOpacity="0.25" />
        {ticks.map((i) => (
          <line
            key={i}
            x1="200"
            y1="20"
            x2="200"
            y2={i % 5 ? 28 : 38}
            strokeWidth={i % 5 ? 1 : 2}
            transform={`rotate(${i * 6} 200 200)`}
          />
        ))}
        <circle cx="200" cy="20" r="7" fill="#C9A84C" stroke="none" />
      </g>
      <g data-ring="middle">
        <circle cx="200" cy="200" r="132" stroke="#C9A84C" strokeWidth="10" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="118" stroke="#0D0D12" strokeOpacity="0.25" />
        <circle cx="200" cy="82" r="5" fill="#0D0D12" />
      </g>
      <g data-ring="inner" stroke="#0D0D12" strokeWidth="2">
        <circle cx="200" cy="200" r="66" />
        {teeth.map((i) => (
          <rect key={i} x="195" y="122" width="10" height="12" rx="3" transform={`rotate(${i * 15} 200 200)`} />
        ))}
        <path d="M200 200V142M200 200l50 29M200 200l-50 29" />
        <circle cx="200" cy="200" r="16" fill="#C9A84C" />
      </g>
    </svg>
  )
}
