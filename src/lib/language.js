import { createContext, useContext } from 'react'

export const LanguageContext = createContext(null)

// Gives { lang, setLang, t }, where `t` is the whole copy tree for the current language.
export const useLanguage = () => useContext(LanguageContext)
