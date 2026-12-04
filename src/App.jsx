import { useEffect, useRef, useState } from 'react'
import DemoDialog from './components/DemoDialog'
import Features from './components/Features'
import Footer from './components/Footer'
import GetStarted from './components/GetStarted'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Navbar from './components/Navbar'
import PauseButton from './components/PauseButton'
import Protocol from './components/Protocol'
import { ScrollTrigger } from './lib/gsap'
import { useLanguage } from './lib/language'
import { PausedContext } from './lib/motion'
import { captureAnchor, restoreAnchor } from './lib/scrollAnchor'
import { restoreScroll } from './lib/scrollMemory'

export default function App() {
  const { lang, setLang, t } = useLanguage()
  const [demoOpen, setDemoOpen] = useState(false)
  const [paused, setPaused] = useState(false)
  const anchor = useRef(null)
  const openDemo = () => setDemoOpen(true)

  const switchLanguage = (next) => {
    if (next === lang) return
    anchor.current = captureAnchor()
    setLang(next)
  }

  // Runs after every section's own effects, so pins and split text are in place.
  useEffect(() => {
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
    if (anchor.current) restoreAnchor(anchor.current)
    else restoreScroll()
    anchor.current = null
  }, [lang])

  // Lets the stylesheet pause the CSS loops too.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-paused', paused)
  }, [paused])

  return (
    <PausedContext value={paused}>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ivory px-6 py-3 font-semibold text-obsidian focus:translate-y-0"
      >
        {t.a11y.skip}
      </a>
      <div className="noise" aria-hidden="true" />
      <Navbar onRequest={openDemo} onSwitch={switchLanguage} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero onRequest={openDemo} />
        <Features />
        {/* Split text cannot be edited in place, so it is rebuilt per language. */}
        <Manifesto key={lang} />
        <Protocol />
        <GetStarted onRequest={openDemo} />
      </main>
      <Footer onRequest={openDemo} />
      <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} />
      <DemoDialog open={demoOpen} onClose={() => setDemoOpen(false)} />
    </PausedContext>
  )
}
