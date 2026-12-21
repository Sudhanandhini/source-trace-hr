import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Copy, ArrowUpRight, Building2, UserSearch, Navigation } from 'lucide-react'
import { CONTACT, SERVICES } from '../data'
import { inputCls, useToast } from './ui'
import { Field } from './Careers'

const MAP_QUERY = 'Bhoomika Sunrise, JP Nagar 8th Phase, Bangalore'
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`

const ROWS = [
  { icon: Phone, label: 'Call us', value: CONTACT.phone, href: CONTACT.phoneHref, tone: 'bg-st-teal-deep text-white', copy: '+919663152176', copyLabel: 'Phone number' },
  { icon: Mail, label: 'Email us', value: CONTACT.email, href: `mailto:${CONTACT.email}`, tone: 'bg-st-blue-deep text-white', copy: CONTACT.email, copyLabel: 'Email' },
  { icon: MapPin, label: 'Visit us', value: CONTACT.address, href: MAP_LINK, tone: 'bg-st-coral-deep text-white', external: true },
  { icon: Clock, label: 'Working hours', value: CONTACT.hours, tone: 'bg-st-orange text-st-night' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const [toast, toastNode] = useToast()

  const copy = async (text, label) => {
    try { await navigator.clipboard.writeText(text); toast(`${label} copied`) } catch { toast('Copy not available') }
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email'
    if (!form.message.trim()) er.message = 'Tell us a little about your requirement'
    setErrors(er)
    if (Object.keys(er).length) return
    const body = `Name: ${form.name}\nCompany: ${form.company || '-'}\nEmail: ${form.email}\nPhone: ${form.phone || '-'}\nService: ${form.service || '-'}\n\n${form.message}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry – ${form.service || 'General'}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      {toastNode}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal grid overflow-hidden rounded-[2.25rem] bg-white shadow-2xl shadow-st-ink/10 ring-1 ring-slate-100 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">

          {/* ---------- Info panel ---------- */}
          <aside className="relative overflow-hidden bg-st-ink p-5 text-white sm:p-10">
            <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-st-teal/25 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-st-orange/20 blur-3xl" />

            <div className="relative">
              <span className="font-script text-2xl text-st-orange">Get in touch</span>
              <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">Let’s Build Your Team Together</h2>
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
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <span className="grid h-20 w-20 animate-[pop_.7s_var(--ease-spring)_both] place-items-center rounded-full bg-st-teal/15">
                  <CheckCircle2 size={44} className="text-st-teal-deep" />
                </span>
                <h3 className="mt-5 text-3xl font-bold text-st-ink">Thank you!</h3>
                <p className="mt-2 max-w-sm text-slate-600">Your email app has opened with your enquiry — just press send and our team will reach out shortly.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-st-coral-deep hover:underline">Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                {/* Audience switch */}
                <div className="grid grid-cols-2 rounded-full bg-st-cream p-1.5 ring-1 ring-st-ink/5 sm:inline-grid">
                  <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-st-ink px-3 py-2.5 text-[13px] font-semibold text-white shadow sm:px-5 sm:text-sm">
                    <Building2 size={16} className="hidden min-[400px]:block" /> I want to hire
                  </span>
                  <a href="#careers" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-[13px] font-semibold text-st-ink transition hover:text-st-teal-deep sm:px-5 sm:text-sm">
                    <UserSearch size={16} className="hidden min-[400px]:block" /> I’m job hunting
                  </a>
                </div>

                <h3 className="mt-7 text-2xl font-bold text-st-ink sm:text-3xl">Tell us about your requirement</h3>

                {/* Service chips */}
                <fieldset className="mt-6">
                  <legend className="mb-2.5 text-sm font-medium text-st-ink">Service you’re interested in</legend>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((s) => {
                      const on = form.service === s.title
                      return (
                        <button type="button" key={s.key} aria-pressed={on}
                          onClick={() => setForm({ ...form, service: on ? '' : s.title })}
                          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${on ? 'border-st-teal-deep bg-st-teal-deep text-white shadow-md' : 'border-slate-200 bg-white text-st-ink hover:border-st-teal hover:bg-st-teal/5'}`}>
                          {on && <span className="mr-1">✓</span>}{s.short}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Name *" error={errors.name}><input className={inputCls} value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" /></Field>
                  <Field label="Company"><input className={inputCls} value={form.company} onChange={set('company')} placeholder="Company name" autoComplete="organization" /></Field>
                  <Field label="Email *" error={errors.email}><input type="email" className={inputCls} value={form.email} onChange={set('email')} placeholder="you@company.com" autoComplete="email" /></Field>
                  <Field label="Phone"><input type="tel" className={inputCls} value={form.phone} onChange={set('phone')} placeholder="+91 ..." autoComplete="tel" /></Field>
                  <div className="sm:col-span-2">
                    <Field label="Requirement *" error={errors.message}>
                      <textarea rows={4} className={inputCls} value={form.message} onChange={set('message')} placeholder="Roles, number of positions, location, timelines..." />
                    </Field>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">Submitting opens your email app with these details filled in.</p>
                  <button className="shine group inline-flex items-center justify-center gap-2 rounded-full bg-st-coral-deep px-8 py-4 font-semibold text-white shadow-lg shadow-st-coral/30 transition hover:-translate-y-0.5 hover:bg-st-rose">
                    Send enquiry <Send size={18} className="transition group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
