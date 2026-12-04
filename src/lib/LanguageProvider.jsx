import { useEffect, useState } from 'react'
import en from '../content/en'
import fr from '../content/fr'
import { LanguageContext } from './language'

const KEY = 'livrexpress:lang'
const content = { en, fr }

function readSaved() {
  try {
    return localStorage.getItem(KEY) === 'fr' ? 'fr' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSaved)

  useEffect(() => {
    const { title, description } = content[lang].meta
    document.documentElement.lang = lang
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [lang])

  const setLang = (next) => {
    setLangState(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Storage blocked: the choice lasts until the page is closed.
    }
  }

  return <LanguageContext value={{ lang, setLang, t: content[lang] }}>{children}</LanguageContext>
}
