import { useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { useLanguage } from '../../lib/language'
import { useLoop, useOnScreen } from '../../lib/useMotion'

const SECONDS_PER_CHAR = 0.06

export default function Typewriter() {
  const { messages, tag } = useLanguage().t.features.typewriter
  const last = messages.length - 1
  const root = useRef(null)
  // Starts fully typed: that is the reduced-motion state.
  const [at, setAt] = useState({ line: last, chars: messages[last].length })

  const onScreen = useOnScreen(root)

  useLoop(
    root,
    () => {
      const move = (line, chars) =>
        setAt((prev) => (prev.line === line && prev.chars === chars ? prev : { line, chars }))

      move(0, 0)
      const tl = gsap.timeline({ repeat: -1 })
      messages.forEach((text, line) => {
        const typed = { n: 0 }
        tl.to(typed, {
          n: text.length,
          duration: text.length * SECONDS_PER_CHAR,
          ease: 'none',
          onUpdate: () => move(line, Math.floor(typed.n)),
        }).to({}, { duration: line === last ? 2.4 : 0.8 })
      })
      return tl
    },
    onScreen,
  )

  return (
    <div
      ref={root}
      aria-hidden="true"
      data-demo="typewriter"
      data-live={onScreen}
      className="flex h-48 flex-col justify-between rounded-[2rem] bg-obsidian p-5 text-ivory"
    >
      <div className="flex items-center gap-2 font-mono text-xs text-ivory/70">
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 rounded-full bg-champagne opacity-75 motion-safe:animate-ping" />
          <span className="relative h-2 w-2 rounded-full bg-champagne" />
        </span>
        {tag}
      </div>
      <ol className="space-y-1.5 font-mono text-sm">
        {messages.map((text, line) => (
          <li key={text} className={`h-5 ${line < at.line ? 'text-ivory/60' : 'text-ivory'}`}>
            {line < at.line ? text : line === at.line ? text.slice(0, at.chars) : ''}
            {line === at.line && (
              <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-champagne motion-safe:animate-blink" />
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
