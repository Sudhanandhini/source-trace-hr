import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Menu, X, Phone, ArrowUpRight, Mail, Clock } from 'lucide-react'
import { NAV, EMPLOYER_LINKS, CONTACT, to } from '../data'
import Logo from './Logo'

// Pages outside the menu that belong under a menu item
const PARENT = { 'executive-search': 'services' }

export default function Header({ page }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = PARENT[page] ?? page
  const [hover, setHover] = useState(null)
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false })
  const links = useRef({})

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // sliding pill follows hovered link, else the active one
  const target = hover ?? active
  useLayoutEffect(() => {
    const place = () => {
      const el = links.current[target]
      // no menu item for this page (e.g. Hire Talent): hide the pill
      setPill((p) => (el ? { left: el.offsetLeft, width: el.offsetWidth, ready: true } : { ...p, ready: false }))
    }
    place()
    document.fonts?.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [target])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] sm:px-5 ${scrolled ? 'pt-2' : 'pt-4'}`}>
      <nav aria-label="Main"
        className={`mx-auto max-w-7xl rounded-[1.75rem] border transition-all duration-500 ${scrolled || open ? 'border-white/60 bg-white shadow-xl shadow-st-ink/10 backdrop-blur-xl' : 'border-st-ink/5 bg-white/70 shadow-md shadow-st-ink/5 backdrop-blur-md'}`}>
        <div className={`flex items-center justify-between gap-4 pl-4 pr-3 transition-all duration-500 sm:pl-5 ${scrolled ? 'h-[80px]' : 'h-[100px]'}`}>
          {/* Logo */}
          <a href={to()} className="flex shrink-0 items-center gap-3" aria-label="Source Trace Consulting — home">
            <Logo compact={scrolled} />
          </a>

          {/* Desktop links with sliding pill */}
          <ul onMouseLeave={() => setHover(null)}
            className="relative hidden items-center rounded-full bg-st-cream/80 p-1.5 ring-1 ring-st-ink/5 lg:flex">
            <span aria-hidden
              className={`absolute bottom-1.5 top-1.5 rounded-full bg-st-blue shadow-lg shadow-st-ink/25 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${pill.ready ? 'opacity-100' : 'opacity-0'}`}
              style={{ left: pill.left, width: pill.width }} />
            {NAV.map(({ id, label, href }) => (
              <li key={id}>
                <a href={href} ref={(el) => (links.current[id] = el)}
                  onMouseEnter={() => setHover(id)} onFocus={() => setHover(id)} onBlur={() => setHover(null)}
                  aria-current={page === id ? 'page' : active === id ? 'true' : undefined}
                  className={`relative z-10 block whitespace-nowrap rounded-full px-3.5 py-2.5 text-[15px] font-semibold transition-colors duration-300 xl:px-4 xl:text-[16px] ${target === id ? 'text-white' : 'text-st-ink hover:text-st-ink'}`}>
                  {label}
                  {active === id && (
                    <span aria-hidden className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-st-orange" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* <a href={CONTACT.phoneHref}
              className="group hidden items-center gap-3 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4 transition hover:bg-st-cream 2xl:flex">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-st-teal/15 text-st-teal-deep transition group-hover:bg-st-teal-deep group-hover:text-white">
                <Phone size={17} />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">Call us</span>
                <span className="text-sm font-semibold text-st-ink">{CONTACT.phone}</span>
              </span>
            </a> */}

            <a href={to('hire-talent')} aria-current={page === 'hire-talent' ? 'page' : undefined}
              className="shine group hidden items-center gap-2 whitespace-nowrap rounded-full bg-st-ink py-2 pl-6 pr-2 text-[15px] font-semibold text-white shadow-lg shadow-st-ink/25 transition hover:-translate-y-0.5 hover:bg-st-blue sm:inline-flex lg:hidden xl:inline-flex">
              Hire Talent
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 transition group-hover:rotate-45 group-hover:bg-white group-hover:text-st-blue">
                <ArrowUpRight size={18} />
              </span>
            </a>

            <button onClick={() => setOpen(!open)}
              className="grid h-11 w-11 place-items-center rounded-full bg-st-ink text-white transition hover:bg-st-blue-deep lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">
              <span className={`transition-transform duration-300 ${open ? 'rotate-90' : ''}`}>{open ? <X size={20} /> : <Menu size={20} />}</span>
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        <div id="mobile-menu" inert={!open}
          className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-contain">
            <ul className="space-y-1 border-t border-st-ink/5 px-3 py-4">
              {NAV.map(({ id, label, href }, n) => (
                <li key={id} style={{ transitionDelay: open ? `${n * 40}ms` : '0ms' }}
                  className={`transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'}`}>
                  <a href={href} aria-current={page === id ? 'page' : active === id ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-lg font-semibold ${active === id ? 'bg-st-ink text-white' : 'text-st-ink hover:bg-st-cream'}`}>
                    {label}
                    {active === id && <span className="h-2 w-2 rounded-full bg-st-orange" />}
                  </a>
                </li>
              ))}
            </ul>
            <div className="grid gap-2 px-3 pb-4 sm:grid-cols-2">
              <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 rounded-2xl bg-st-teal-deep px-4 py-3.5 font-semibold text-white">
                <Phone size={16} /> {CONTACT.phone}
              </a>
              {EMPLOYER_LINKS.map(({ label, href }, n) => (
                <a key={label} href={href} className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 font-semibold ${n ? 'bg-st-cream text-st-ink' : 'bg-st-ink text-white'}`}>
                  {label} <ArrowUpRight size={16} />
                </a>
              ))}
              <div className="flex flex-col items-center gap-1.5 pt-2 text-xs text-slate-500 sm:col-span-2 sm:flex-row sm:justify-center sm:gap-4">
                <span className="inline-flex items-center gap-1.5"><Clock size={13} /> {CONTACT.hours}</span>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1.5 hover:text-st-ink"><Mail size={13} /> {CONTACT.email}</a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
