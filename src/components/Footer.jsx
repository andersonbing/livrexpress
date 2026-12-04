import { useRef } from 'react'
import { brandName } from '../content/shared'
import { useLanguage } from '../lib/language'
import { useOnScreen } from '../lib/useMotion'

const heading = 'font-mono text-xs text-ivory/70'
const link = 'lift rounded-full py-2 text-left'

export default function Footer({ onRequest }) {
  const { t } = useLanguage()
  const { footer } = t
  const root = useRef(null)
  const onScreen = useOnScreen(root)

  return (
    <footer ref={root} data-live={onScreen} className="rounded-t-[4rem] bg-obsidian px-8 pb-24 pt-20 text-ivory sm:px-10 lg:px-16 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-3xl font-bold tracking-tighter">{brandName}</p>
            <p className="mt-3 max-w-xs text-ivory/80">{t.tagline}</p>
          </div>
          <nav aria-label={footer.explore}>
            <p className={heading}>{footer.explore}</p>
            <ul className="mt-3">
              {Object.entries(t.nav).map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={heading}>{footer.service}</p>
            <button type="button" onClick={onRequest} className={`mt-3 ${link}`}>
              {t.cta.label}
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-ivory/15 pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <p className="flex shrink-0 items-center gap-3 font-mono text-xs">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {footer.status}
          </p>
          <p className="max-w-md text-balance text-sm text-ivory/70 sm:text-right">{footer.note}</p>
        </div>
      </div>
    </footer>
  )
}
