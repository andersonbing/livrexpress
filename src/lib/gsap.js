import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)
gsap.defaults({ ease: 'power3.out' })

export const EASE = { enter: 'power3.out', morph: 'power2.inOut' }
export const STAGGER = { text: 0.08, card: 0.15 }

// Measuring is expensive, so it happens once on mount (see App) and not again on load:
// images have fixed sizes, and late fonts are handled below.
ScrollTrigger.config({ autoRefreshEvents: 'visibilitychange,resize' })

let timer
let measuredHeight = 0
ScrollTrigger.addEventListener('refresh', () => {
  measuredHeight = document.documentElement.scrollHeight
})
document.fonts?.addEventListener('loadingdone', () => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    if (document.documentElement.scrollHeight !== measuredHeight) ScrollTrigger.refresh()
  }, 150)
})

export { gsap, ScrollTrigger, SplitText }
