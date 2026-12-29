import { useEffect, useState } from 'react'
import { ArrowUp, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { NAV, SERVICES, EMPLOYER_LINKS, CANDIDATE_LINKS, CONTACT, TAGLINE, to } from '../data'
import Logo from './Logo'

export default function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <footer className="bg-st-ink text-white/75">
      <div className="brand-bar h-1.5" />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:grid-cols-[1.5fr_.8fr_1.3fr_1.1fr_1.5fr]">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <a href={to()} aria-label="Source Trace Consulting — home"><Logo full /></a>
          {/* <p className="mt-4 text-sm leading-relaxed">Recruitment and talent acquisition firm, est. 2022 — Healthcare, IT, Corporate, Sales and Non-IT hiring across India.</p> */}
          <p className="mt-3 font-script text-xl text-st-orange">{TAGLINE}</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => <li key={n.id}><a href={n.href} className="transition hover:pl-1 hover:text-st-orange">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.map((s) => <li key={s.key}><a href={to('services', `#${s.key}`)} className="transition hover:pl-1 hover:text-st-orange">{s.title}</a></li>)}
          </ul>
        </div>
        <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-8 md:col-span-1 md:grid-cols-1 md:content-start">
          {[['For Employers', EMPLOYER_LINKS], ['For Candidates', CANDIDATE_LINKS]].map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-2 text-sm">
                {links.map((l) => <li key={l.label}><a href={l.href} className="transition hover:pl-1 hover:text-st-orange">{l.label}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-st-coral" />{CONTACT.address}</li>
            <li><a href={CONTACT.phoneHref} className="flex gap-3 hover:text-st-orange"><Phone size={16} className="shrink-0 text-st-teal" />{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="flex gap-3 hover:text-st-orange"><Mail size={16} className="shrink-0 text-st-orange" /><span className="min-w-0 break-words">{CONTACT.email.split('@')[0]}<wbr />@{CONTACT.email.split('@')[1]}</span></a></li>
            <li className="flex gap-3"><Clock size={16} className="shrink-0 text-st-blue" />{CONTACT.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs">
        Copyright © {new Date().getFullYear()} Source Trace Consulting. All rights reserved.
      </div>

      <a href={CONTACT.phoneHref} aria-label="Call Source Trace"
        className="fixed bottom-6 left-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-st-teal-deep text-white shadow-xl transition hover:scale-110 lg:hidden">
        <Phone size={22} />
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-st-teal/50" />
      </a>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-st-coral-deep text-white shadow-xl transition hover:-translate-y-1 hover:bg-st-rose ${show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
        <ArrowUp size={20} />
      </button>
    </footer>
  )
}
