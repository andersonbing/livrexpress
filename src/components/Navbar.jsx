import { useEffect, useState } from 'react'
import { brandName } from '../content/shared'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useLanguage } from '../lib/language'
import Button from './Button'
import LanguageSwitch from './LanguageSwitch'

export default function Navbar({ onRequest, onSwitch }) {
  const { t } = useLanguage()
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'bottom top+=96',
        end: 'max',
        onEnter: () => setPastHero(true),
        onLeaveBack: () => setPastHero(false),
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label={t.a11y.mainNav}
        data-morphed={pastHero}
        className={`pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border py-2 pl-5 pr-2 transition-colors duration-500 ease-in-out sm:gap-6 sm:pl-6 ${
          pastHero
            ? 'border-slate/10 bg-ivory/60 text-obsidian backdrop-blur-xl'
            : 'border-transparent bg-transparent text-ivory'
        }`}
      >
        <a href="#hero" className="lift rounded-full font-bold tracking-tight">
          {brandName}
        </a>
        <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
          {Object.entries(t.nav).map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="lift rounded-full">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 sm:gap-4">
          <LanguageSwitch onSwitch={onSwitch} />
          {/* Very narrow phones keep the logo and language switch; the hero has its own button. */}
          <Button
            size="nav"
            onClick={onRequest}
            variant={pastHero ? 'onLight' : 'onDark'}
            className="max-[359px]:hidden"
          >
            <span className="sm:hidden">{t.cta.short}</span>
            <span className="hidden sm:inline">{t.cta.label}</span>
          </Button>
        </div>
      </nav>
    </header>
  )
}
