import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { EASE, STAGGER, gsap } from '../lib/gsap'
import { useLanguage } from '../lib/language'
import { useMotion } from '../lib/useMotion'
import Button from './Button'

export default function GetStarted({ onRequest }) {
  const { t } = useLanguage()
  const root = useRef(null)

  useMotion(
    root,
    () => {
      gsap.fromTo(
        '[data-rise]',
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: EASE.enter,
          stagger: STAGGER.text,
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
        },
      )
    },
    () => gsap.set('[data-rise]', { autoAlpha: 1 }),
  )

  return (
    <section id="request" ref={root} className="px-6 py-32 text-center sm:px-10 lg:px-16 lg:py-48">
      <h2
        data-rise
        className="invisible mx-auto max-w-5xl text-balance text-[clamp(2.5rem,7vw,6rem)] font-bold leading-none tracking-tighter text-obsidian"
      >
        {t.getStarted.title}
      </h2>
      <div data-rise className="invisible mt-12">
        <Button variant="onLight" size="lg" onClick={onRequest}>
          {t.cta.label}
          <ArrowRight size={20} aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
