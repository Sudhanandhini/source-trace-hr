import { ArrowRight } from 'lucide-react'

const STYLES = {
  primary: 'shine bg-st-ink text-white shadow-lg shadow-st-ink/25 hover:bg-st-blue-deep',
  outline: 'border-2 border-st-ink/15 bg-white text-st-ink hover:border-st-teal-deep hover:text-st-teal-deep',
  orange: 'shine bg-st-orange text-st-night hover:bg-white',
  ghost: 'border border-white/30 text-white hover:bg-white/10',
}

export default function Button({ href, kind = 'primary', arrow = false, children }) {
  return (
    <a href={href} className={`group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold sm:px-7 sm:text-base transition hover:-translate-y-0.5 ${STYLES[kind]}`}>
      {children}
      {arrow && <ArrowRight size={18} className="transition group-hover:translate-x-1" />}
    </a>
  )
}
