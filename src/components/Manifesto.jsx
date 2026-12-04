import { useRef } from 'react'
import { images } from '../content/shared'
import { EASE, STAGGER, SplitText, gsap } from '../lib/gsap'
import { useLanguage } from '../lib/language'
import { useMotion } from '../lib/useMotion'

const widths = [640, 1000, 1400] // faint background texture: small files are enough
const srcSet = widths.map((w) => `${images.manifesto}&w=${w} ${w}w`).join(', ')

export default function Manifesto() {
  const { t } = useLanguage()
  const { common, ours } = t.manifesto
  const { before, accent, after } = ours
  const root = useRef(null)
  const texture = useRef(null)

  useMotion(
    root,
    () => {
      gsap.fromTo(
        texture.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )

      const splits = gsap.utils.toArray('[data-reveal]').map((line) => {
        // Words only: they keep wrapping naturally when the window is resized.
        const split = SplitText.create(line, { type: 'words', aria: 'none' })
        gsap.set(line, { autoAlpha: 1 })
        gsap.fromTo(
          split.words,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: EASE.enter,
            stagger: STAGGER.text,
            scrollTrigger: { trigger: line, start: 'top 80%', once: true },
          },
        )
        return split
      })
      return () => splits.forEach((split) => split.revert())
    },
    () => gsap.set('[data-reveal]', { autoAlpha: 1 }),
  )

  return (
    <section
      id="manifesto"
      ref={root}
      className="relative overflow-hidden bg-obsidian px-6 py-32 text-ivory sm:px-10 lg:px-16 lg:py-48"
    >
      <img
        ref={texture}
        src={`${images.manifesto}&w=1000`}
        srcSet={srcSet}
        sizes="100vw"
        alt=""
        loading="lazy"
        className="absolute inset-x-0 -top-[15%] h-[130%] w-full max-w-none object-cover opacity-10"
      />

      <div className="relative mx-auto max-w-7xl">
        <h2 className="sr-only">{t.nav.manifesto}</h2>
        {/* Screen readers get whole sentences; the animated copies are split into words. */}
        <p className="sr-only">{common}</p>
        <p className="sr-only">{`${before} ${accent} ${after}`.trim()}</p>

        <p
          data-reveal
          aria-hidden="true"
          className="invisible max-w-xl text-balance text-lg leading-relaxed text-ivory/70 sm:text-2xl"
        >
          {common}
        </p>
        <p
          data-reveal
          aria-hidden="true"
          className="invisible mt-10 max-w-6xl font-drama text-[clamp(2.75rem,8vw,7.5rem)] italic leading-[1.05] tracking-tight"
        >
          {before} <span className="text-champagne">{accent}</span> {after}
        </p>
      </div>
    </section>
  )
}
