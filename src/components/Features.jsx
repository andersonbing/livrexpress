import { useRef } from 'react'
import { EASE, STAGGER, gsap } from '../lib/gsap'
import { useLanguage } from '../lib/language'
import { useMotion } from '../lib/useMotion'
import Scheduler from './features/Scheduler'
import Shuffler from './features/Shuffler'
import Typewriter from './features/Typewriter'

const demos = { shuffler: Shuffler, typewriter: Typewriter, scheduler: Scheduler }

export default function Features() {
  const { lang, t } = useLanguage()
  const root = useRef(null)

  useMotion(
    root,
    () => {
      gsap.fromTo(
        '[data-card]',
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: EASE.enter,
          stagger: STAGGER.card,
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
        },
      )
    },
    () => gsap.set('[data-card]', { autoAlpha: 1 }),
  )

  return (
    <section id="features" ref={root} className="px-4 py-24 sm:px-10 lg:px-16 lg:py-36">
      <h2 className="sr-only">{t.nav.features}</h2>
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        {Object.entries(demos).map(([id, Demo]) => (
          <article
            key={id}
            data-card
            className="invisible flex flex-col gap-8 rounded-[2rem] border border-slate/10 bg-ivory p-6 shadow-xl shadow-obsidian/5 sm:p-8 lg:p-6 xl:p-8"
          >
            {/* Demos restart in the new language. */}
            <Demo key={lang} />
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-obsidian">{t.features[id].title}</h3>
              <p className="mt-2 text-balance leading-relaxed text-slate">{t.features[id].body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
