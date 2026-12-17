import { useEffect, useState } from 'react'
import { ArrowUp, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { NAV, SERVICES, CONTACT } from '../data'
import logoWhite from '../assets/logo-white.png'

export default function Footer({ onPickService }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <footer className="bg-st-ink text-white/75">
      <div className="brand-bar h-1.5" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3"><img src={logoWhite} alt="Source Trace — Hiring Minds" className="h-20 w-auto" /></div>
          <p className="mt-4 text-sm leading-relaxed">Bangalore-based HR sourcing and staffing partner — connecting great companies with great people, PAN India.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="transition hover:pl-1 hover:text-st-orange">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.map((s, n) => <li key={s.key}><a href="#services" onClick={(e) => { e.preventDefault(); onPickService(n) }} className="transition hover:pl-1 hover:text-st-orange">{s.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-st-coral" />{CONTACT.address}</li>
            <li><a href={CONTACT.phoneHref} className="flex gap-3 hover:text-st-orange"><Phone size={16} className="shrink-0 text-st-teal" />{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="flex gap-3 break-all hover:text-st-orange"><Mail size={16} className="shrink-0 text-st-orange" />{CONTACT.email}</a></li>
            <li className="flex gap-3"><Clock size={16} className="shrink-0 text-st-blue" />{CONTACT.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs">
        Copyright © {new Date().getFullYear()} Source Trace Consultant. All rights reserved.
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
