import logo from '../assets/logo.png'
import logoFull from '../assets/logo-full.png'

/* Brand logo artwork.
   default = mark + name (header; the tagline would be unreadable at that size).
   full = complete logo with tagline, on a white card so it stays readable on dark backgrounds. */
export default function Logo({ full = false, compact = false, className = '' }) {
  if (full) {
    return (
      <span className={`inline-block rounded-2xl bg-white p-4 ${className}`}>
        <img src={logoFull} alt="" width="800" height="577" className="h-auto w-48" />
      </span>
    )
  }
  return (
    <img src={logo} alt="" width="640" height="357"
      className={`w-auto shrink-0 transition-all duration-500 ${compact ? 'h-[58px]' : 'h-[72px]'} ${className}`} />
  )
}
