// Remembers where the visitor is within the current section, so a language switch
// that changes text heights does not move them elsewhere on the page.
export function captureAnchor() {
  const middle = window.innerHeight / 2
  const block = [...document.querySelectorAll('main > section, footer')].find((el) => {
    const { top, bottom } = el.getBoundingClientRect()
    return top <= middle && bottom > middle
  })
  if (!block) return null
  const { top, height } = block.getBoundingClientRect()
  return { selector: block.id ? `#${block.id}` : 'footer', ratio: (middle - top) / height }
}

export function restoreAnchor({ selector, ratio }) {
  const el = document.querySelector(selector)
  if (!el) return
  const { top, height } = el.getBoundingClientRect()
  window.scrollTo(0, window.scrollY + top + height * ratio - window.innerHeight / 2)
}
