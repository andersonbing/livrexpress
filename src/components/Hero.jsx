import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { images } from '../content/shared'
import { EASE, STAGGER, gsap } from '../lib/gsap'
import { useLanguage } from '../lib/language'
import Button from './Button'

const widths = [640, 1024, 1600, 2400]
const srcSet = widths.map((w) => `${images.hero}&w=${w} ${w}w`).join(', ')

export default function Hero({ onRequest }) {
  const { t } = useLanguage()
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parts start hidden in CSS so they never flash before the entrance.
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-rise]',
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.1, delay: 0.15, ease: EASE.enter, stagger: STAGGER.text },
        )
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-rise]', { autoAlpha: 1 })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={root}
      className="relative flex min-h-[100dvh] items-end overflow-hidden bg-obsidian text-ivory"
    >
      <img
        src={`${images.hero}&w=1600`}
        srcSet={srcSet}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black via-obsidian/80 to-obsidian/60"
      />

      <div className="relative w-full px-6 pb-12 pt-28 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
        <h1>
          <span
            data-rise
            className="invisible block text-[clamp(1.5rem,3.2vw,3rem)] font-bold leading-tight tracking-tighter"
          >
            {t.hero.lead}{' '}
          </span>
          <span
            data-rise
            className="invisible block font-drama text-[clamp(4.5rem,min(15vw,30vh),13rem)] italic leading-[0.95] tracking-tight [padding-bottom:0.1em]"
          >
            {t.hero.drama}
          </span>
        </h1>
        <p data-rise className="invisible mt-6 max-w-md text-balance text-base leading-relaxed text-ivory/80 sm:text-lg">
          {t.hero.sub}
        </p>
        <div data-rise className="invisible mt-8">
          <Button onClick={onRequest}>
            {t.cta.label}
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  )
}
