const base =
  'group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-full ' +
  'font-semibold tracking-tight transition-transform duration-300 ease-magnetic ' +
  'motion-safe:hover:scale-[1.03] motion-safe:active:scale-[0.98]'

const sizes = {
  nav: 'px-4 py-3 text-sm sm:px-6',
  md: 'px-7 py-3 text-sm',
  lg: 'px-10 py-5 text-lg sm:px-14 sm:py-6 sm:text-xl',
}

// `fill` is the layer that slides up on hover; `hover` is the text colour on top of it.
const variants = {
  onDark: { box: 'bg-champagne text-obsidian', fill: 'bg-ivory', hover: '' },
  onLight: { box: 'bg-champagne text-obsidian', fill: 'bg-obsidian', hover: 'group-hover:text-ivory' },
}

export default function Button({ variant = 'onDark', size = 'md', className = '', children, ...props }) {
  const v = variants[variant]

  return (
    <button type="button" className={`${base} ${sizes[size]} ${v.box} ${className}`} {...props}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-300 ease-magnetic group-hover:translate-y-0 motion-reduce:transition-none ${v.fill}`}
      />
      <span className={`relative inline-flex items-center gap-2 transition-colors duration-300 ${v.hover}`}>
        {children}
      </span>
    </button>
  )
}
