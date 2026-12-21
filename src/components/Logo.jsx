import mark from '../assets/logo-mark.png'

/* Brand lockup: logo mark + wordmark set in live type so it stays sharp at any size.
   light = for dark backgrounds (navy lettering becomes white). */
export default function Logo({ light = false, compact = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src={mark} alt="" width="360" height="283"
        className={`w-auto shrink-0 transition-all duration-500 ${compact ? 'h-10' : 'h-12 sm:h-14'}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold uppercase tracking-tight transition-all duration-500 ${compact ? 'text-[19px]' : 'text-[20px] sm:text-[23px]'}`}>
          <span className={light ? 'text-white' : 'text-st-ink'}>Source</span>{' '}
          <span className={light ? 'text-st-teal' : 'text-st-teal-deep'}>Trace</span>
        </span>
        <span className={`mt-1 flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[.42em] sm:text-[10.5px] ${light ? 'text-white/75' : 'text-slate-600'}`}>
          <span aria-hidden className={`h-px flex-1 ${light ? 'bg-white/40' : 'bg-slate-400'}`} />
          Consulting
          <span aria-hidden className={`h-px flex-1 ${light ? 'bg-white/40' : 'bg-slate-400'}`} />
        </span>
      </span>
    </span>
  )
}
