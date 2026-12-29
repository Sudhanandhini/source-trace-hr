import { MapPin, Phone, Mail, Clock, Copy, ArrowUpRight, Building2, UserSearch, Navigation } from 'lucide-react'
import { CONTACT, to } from '../data'
import { useToast } from './ui'
import EnquiryForm from './EnquiryForm'

const MAP_QUERY = 'Bhoomika Sunrise, JP Nagar 8th Phase, Bangalore'
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`

const ROWS = [
  { icon: Phone, label: 'Call us', value: CONTACT.phone, href: CONTACT.phoneHref, tone: 'bg-st-teal-deep text-white', copy: '+919663152176', copyLabel: 'Phone number' },
  { icon: Mail, label: 'Email us', value: CONTACT.email, href: `mailto:${CONTACT.email}`, tone: 'bg-st-blue-deep text-white', copy: CONTACT.email, copyLabel: 'Email' },
  { icon: MapPin, label: 'Visit us', value: CONTACT.address, href: MAP_LINK, tone: 'bg-st-coral-deep text-white', external: true },
  { icon: Clock, label: 'Working hours', value: CONTACT.hours, tone: 'bg-st-orange text-st-night' },
]

export default function Contact() {
  const [toast, toastNode] = useToast()

  const copy = async (text, label) => {
    try { await navigator.clipboard.writeText(text); toast(`${label} copied`) } catch { toast('Copy not available') }
  }

  return (
    <section id="contact" className="bg-white py-16 lg:py-24">
      {toastNode}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal grid overflow-hidden rounded-[2.25rem] bg-white shadow-2xl shadow-st-ink/10 ring-1 ring-slate-100 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">

          {/* ---------- Info panel ---------- */}
          <aside className="relative overflow-hidden bg-st-ink p-5 text-white sm:p-10">
            <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-st-teal/25 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-st-orange/20 blur-3xl" />

            <div className="relative">
              <span className="font-script text-2xl text-st-orange">Get in touch</span>
              <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">Talk to Our Team</h2>
              <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
              <p className="mt-5 text-white/70">Share your hiring requirement — a single niche role or a bulk hiring project — and our team will get back to you shortly.</p>

              <ul className="stagger mt-8 space-y-3">
                {ROWS.map(({ icon: Icon, label, value, href, tone, copy: copyText, copyLabel, external }) => (
                  <li key={label} className="group flex items-center gap-3 rounded-2xl sm:gap-4 border border-white/10 bg-white/[.05] p-3.5 transition hover:border-white/20 hover:bg-white/[.09]">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone} transition group-hover:scale-105`}>
                      <Icon size={19} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold uppercase tracking-widest text-white/50">{label}</div>
                      {href ? (
                        <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}
                          className="block break-words text-[15px] font-semibold leading-snug hover:text-st-orange">
                          {label === 'Email us' ? <>{value.split('@')[0]}<wbr />@{value.split('@')[1]}</> : value}
                        </a>
                      ) : (
                        <div className="text-[15px] font-semibold leading-snug">{value}</div>
                      )}
                    </div>
                    {copyText && (
                      <button type="button" onClick={() => copy(copyText, copyLabel)} aria-label={`Copy ${copyLabel.toLowerCase()}`}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white">
                        <Copy size={15} />
                      </button>
                    )}
                    {external && (
                      <ArrowUpRight size={18} className="shrink-0 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    )}
                  </li>
                ))}
              </ul>

              {/* Map preview */}
              <div className="relative mt-6 overflow-hidden rounded-2xl ring-1 ring-white/10">
                <iframe title="Source Trace office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={-1}
                  className="pointer-events-none h-48 w-full border-0 grayscale-[35%]"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`} />
                <div className="absolute inset-0 bg-gradient-to-t from-st-ink/80 via-transparent to-transparent" />
                <a href={MAP_LINK} target="_blank" rel="noreferrer"
                  className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-st-ink shadow-lg transition hover:-translate-y-0.5 hover:bg-st-orange hover:text-st-night">
                  <Navigation size={15} /> Get directions
                </a>
              </div>
            </div>
          </aside>

          {/* ---------- Form ---------- */}
          <div className="p-5 sm:p-10 lg:p-12">
            {/* Shortcuts to the dedicated forms */}
            <div className="mb-8 flex flex-wrap gap-x-7 gap-y-3 border-b border-slate-200 pb-6 text-sm font-semibold text-st-blue-deep">
              <a href={to('hire-talent')} className="inline-flex items-center gap-2 hover:underline"><Building2 size={17} /> Submit a hiring requirement</a>
              <a href={to('careers')} className="inline-flex items-center gap-2 hover:underline"><UserSearch size={17} /> I’m looking for a job</a>
            </div>
            <EnquiryForm kind="general" />
          </div>
        </div>
      </div>
    </section>
  )
}
