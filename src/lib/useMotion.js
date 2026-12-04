import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger, gsap } from './gsap'
import { usePaused } from './motion'

// Runs `play` in a GSAP context scoped to `root`, or `still` when the visitor
// prefers reduced motion. Everything is reverted on unmount.
export function useMotion(root, play, still) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia(root)
      mm.add('(prefers-reduced-motion: no-preference)', () => play())
      if (still) mm.add('(prefers-reduced-motion: reduce)', () => still())
    }, root)
    return () => ctx.revert()
    // The callbacks only use refs and state setters, so they run once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

// An endless animation that runs only while `active` is true and the visitor has not paused motion.
export function useLoop(root, build, active) {
  const paused = usePaused()
  const running = active && !paused
  const loop = useRef(null)
  const wanted = useRef(running)

  useMotion(root, () => {
    loop.current = build()
    loop.current.paused(!wanted.current)
    return () => {
      loop.current = null
    }
  })

  useEffect(() => {
    wanted.current = running
    loop.current?.paused(!running)
  }, [running])
}

// True while the element is on screen.
export function useOnScreen(root) {
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: ({ isActive }) => setOnScreen(isActive),
      })
    }, root)
    return () => ctx.revert()
  }, [root])

  return onScreen
}
