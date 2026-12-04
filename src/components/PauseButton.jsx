import { Pause, Play } from 'lucide-react'
import { useLanguage } from '../lib/language'

// Hidden when the system already asks for reduced motion: nothing loops then.
export default function PauseButton({ paused, onToggle }) {
  const { t } = useLanguage()
  const label = paused ? t.a11y.play : t.a11y.pause
  const Icon = paused ? Play : Pause

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onToggle}
      className="lift fixed bottom-4 right-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-ivory/25 bg-obsidian text-ivory motion-reduce:hidden"
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  )
}
