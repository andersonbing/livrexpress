import { createContext, useContext } from 'react'

// True while the visitor has paused the looping animations.
export const PausedContext = createContext(false)

export const usePaused = () => useContext(PausedContext)
