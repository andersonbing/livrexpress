// The browser restores scroll before React has rendered, when the page is still
// too short, and gives up. We remember the position and reapply it after layout.
const KEY = 'livrexpress:scroll'

function read() {
  try {
    const type = performance.getEntriesByType('navigation')[0]?.type
    if (type !== 'reload' && type !== 'back_forward') return null
    const saved = sessionStorage.getItem(KEY)
    return saved === null ? null : Number(saved)
  } catch {
    return null
  }
}

const saved = read()

window.addEventListener('pagehide', () => {
  try {
    sessionStorage.setItem(KEY, String(Math.round(window.scrollY)))
  } catch {
    // Storage blocked: fall back to the browser's own behaviour.
  }
})

// Call once every section is mounted and ScrollTrigger has been refreshed.
export function restoreScroll() {
  const target = document.getElementById(window.location.hash.slice(1))
  if (saved === null && !target) return

  let landed = null
  const go = () => {
    // Someone who has moved away on purpose stays where they are.
    if (landed !== null && Math.abs(window.scrollY - landed) > 60) return
    if (saved === null) target.scrollIntoView()
    else window.scrollTo(0, saved)
    landed = window.scrollY
  }
  go()

  // Late fonts can shift the layout: land again, unless the visitor has taken over.
  const release = () => document.fonts?.removeEventListener('loadingdone', go)
  document.fonts?.addEventListener('loadingdone', go)
  for (const name of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
    window.addEventListener(name, release, { once: true, passive: true })
  }
  setTimeout(release, 10000)
}
