import { useRef, useState } from 'react'
import { Bike, CheckCheck, Package } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { useLanguage } from '../../lib/language'
import { useLoop, useOnScreen } from '../../lib/useMotion'

const icons = [Package, Bike, CheckCheck]

export default function Shuffler() {
  const { labels } = useLanguage().t.features.shuffler
  const root = useRef(null)
  // Each turn brings the last card to the front, so 0, 2, 1 reads in delivery order.
  const [order, setOrder] = useState([0, 2, 1])

  useLoop(
    root,
    () =>
      gsap.to({}, {
        duration: 3,
        repeat: -1,
        onRepeat: () =>
          setOrder((current) => {
            const next = [...current]
            next.unshift(next.pop())
            return next
          }),
      }),
    useOnScreen(root),
  )

  return (
    <div ref={root} aria-hidden="true" data-demo="shuffler" className="relative h-48">
      {labels.map((label, i) => {
        const Icon = icons[i]
        const pos = order.indexOf(i)
        return (
          <div
            key={label}
            data-pos={pos}
            className="absolute inset-x-0 top-0 flex h-32 flex-col justify-between rounded-[2rem] border border-slate/10 bg-white p-5 shadow-lg shadow-obsidian/5 transition-[transform,opacity] duration-700 ease-elastic motion-reduce:transition-none"
            style={{
              transform: `translateY(${pos * 24}px) scale(${1 - pos * 0.06})`,
              opacity: 1 - pos * 0.3,
              zIndex: 3 - pos,
            }}
          >
            <div
              className={`flex items-center justify-between transition-opacity duration-300 ${pos ? 'opacity-0' : ''}`}
            >
              <span className="font-mono text-xs text-slate/70">0{i + 1} / 03</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-champagne text-obsidian">
                <Icon size={16} />
              </span>
            </div>
            <span
              className={`text-lg font-semibold tracking-tight text-obsidian transition-opacity duration-300 ${pos ? 'opacity-0' : ''}`}
            >
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
