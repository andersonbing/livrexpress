import { useRef, useState } from 'react'
import { ScrollTrigger, gsap } from '../lib/gsap'
import { useLanguage } from '../lib/language'
import { useMotion } from '../lib/useMotion'
import LaserGrid from './protocol/LaserGrid'
import Rings from './protocol/Rings'
import Waveform from './protocol/Waveform'

const looks = [
  { Visual: Rings, tone: 'bg-ivory text-obsidian', muted: 'text-slate' },
  { Visual: LaserGrid, tone: 'bg-slate text-ivory', muted: 'text-ivory/80' },
  { Visual: Waveform, tone: 'bg-obsidian text-ivory', muted: 'text-ivory/80' },
]

export default function Protocol() {
  const { t } = useLanguage()
  const root = useRef(null)
  const [playing, setPlaying] = useState([false, false, false])

  useMotion(root, () => {
    const slots = gsap.utils.toArray('[data-slot]')
    const last = slots.length - 1

    slots.forEach((slot, i) => {
      const next = slots[i + 1]

      // Each visual runs from the moment its card appears until the next one covers it.
      ScrollTrigger.create({
        trigger: slot,
        start: 'top bottom',
        endTrigger: next ?? slot,
        end: next ? 'top top' : 'bottom top',
        onToggle: ({ isActive }) =>
          setPlaying((prev) => prev.map((value, n) => (n === i ? isActive : value))),
      })

      if (!next) return

      ScrollTrigger.create({
        trigger: slot,
        start: 'top top',
        endTrigger: slots[last],
        end: 'top top',
        pin: true,
        pinSpacing: false,
      })

      gsap.fromTo(
        slot.firstElementChild,
        { scale: 1, opacity: 1, filter: 'blur(0px)' },
        {
          scale: 0.9,
          opacity: 0.5,
          filter: 'blur(20px)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
        },
      )
    })
  })

  return (
    <section id="protocol" ref={root} className="relative bg-obsidian">
      <h2 className="sr-only">{t.nav.protocol}</h2>
      {t.protocol.map(({ title, body }, i) => {
        const { Visual, tone, muted } = looks[i]
        return (
          // The margin gives each card a moment alone before the next one arrives.
          <div key={i} data-slot className={`relative h-screen ${i ? 'motion-safe:mt-[40vh]' : ''}`}>
            <article
              className={`absolute inset-0 grid content-center gap-8 overflow-hidden rounded-[2rem] px-6 pb-10 pt-24 sm:grid-cols-2 sm:items-center sm:gap-12 sm:rounded-[3rem] sm:px-10 lg:px-16 ${tone}`}
            >
              <div className="mx-auto h-[38vh] w-full max-w-md sm:order-2 sm:h-[62vh] sm:max-w-xl">
                <Visual playing={playing[i]} />
              </div>
              <div className="sm:order-1">
                <p className={`font-mono text-sm ${muted}`}>0{i + 1} / 03</p>
                <h3 className="mt-4 text-[clamp(2.5rem,min(7vw,14vh),6rem)] font-bold leading-none tracking-tighter">
                  {title}
                </h3>
                <p className={`mt-5 max-w-sm text-balance text-base leading-relaxed sm:text-lg ${muted}`}>{body}</p>
              </div>
            </article>
          </div>
        )
      })}
    </section>
  )
}
