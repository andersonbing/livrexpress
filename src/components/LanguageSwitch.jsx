import { useLanguage } from '../lib/language'

const options = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
]

export default function LanguageSwitch({ onSwitch }) {
  const { lang, t } = useLanguage()

  return (
    <div role="group" aria-label={t.a11y.language} className="flex items-center font-mono text-xs">
      {options.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={`${label}, ${name}`}
          aria-pressed={lang === code}
          onClick={() => onSwitch(code)}
          className={`lift h-11 w-8 rounded-full ${
            lang === code ? 'font-medium underline decoration-2 underline-offset-4' : 'opacity-75'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
