import { useState } from 'react'
import { UserPlus, FileSearch, MessagesSquare, PartyPopper, Send, CheckCircle2 } from 'lucide-react'
import { CONTACT, INDUSTRIES } from '../data'
import { SectionTitle, inputCls } from './ui'

const STEPS = [
  { icon: UserPlus, title: 'Share your profile', text: 'Send us your details and resume.', c: 'bg-st-orange text-st-night!' },
  { icon: FileSearch, title: 'Screening', text: 'We match you against open requirements.', c: 'bg-st-blue-deep' },
  { icon: MessagesSquare, title: 'Interviews', text: 'We prepare you and line up interviews.', c: 'bg-st-coral-deep' },
  { icon: PartyPopper, title: 'Get placed', text: 'Join a company that fits you.', c: 'bg-st-teal-deep' },
]
const LEVELS = ['Fresher', '1–3 years', '3–7 years', '7–12 years', '12+ years / Leadership']

export default function Careers() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', level: '', area: '', role: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email'
    if (!/^[+\d\s-]{10,}$/.test(form.phone)) er.phone = 'Enter a valid phone number'
    if (!form.level) er.level = 'Select your experience'
    setErrors(er)
    if (Object.keys(er).length) return
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nExperience: ${form.level}\nIndustry: ${form.area || '-'}\nRole sought: ${form.role || '-'}\n\n(Please attach your resume to this email.)`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Job application – ${form.name}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="careers" className="relative overflow-hidden bg-st-ink py-20 lg:py-28">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-st-teal/20 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-st-coral/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle light eyebrow="Careers" title="Your next career move starts here"
          sub="Freshers, experienced professionals or leaders — register with us and we’ll match you with the right opportunity." />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <ol className="stagger relative space-y-8 lg:self-center">
          <span aria-hidden className="timeline-line absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-st-orange via-st-coral to-st-teal" />
          {STEPS.map(({ icon: Icon, title, text, c }, n) => (
            <li key={title} className="relative flex gap-5">
              <span className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-xl ${c} text-white shadow-lg ring-4 ring-st-ink`}><Icon size={22} /></span>
              <div className="pt-1">
                <span className="text-xs font-bold uppercase tracking-widest text-st-orange">Step 0{n + 1}</span>
                <h4 className="mt-0.5 text-lg font-bold text-white">{title}</h4>
                <p className="mt-1 text-sm text-white/70">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="reveal from-right rounded-3xl bg-white p-6 shadow-2xl sm:p-10">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={56} className="mx-auto text-st-teal-deep" />
              <h3 className="mt-4 text-2xl font-bold text-st-ink">Almost done!</h3>
              <p className="mx-auto mt-2 max-w-md text-slate-600">
                Your email app has opened with your details. Attach your resume and hit send — or email it directly to{' '}
                <a className="font-semibold text-st-blue underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </p>
              <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-st-coral-deep hover:underline">Submit another profile</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3 className="text-2xl font-bold text-st-ink">Submit your profile</h3>
              <p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Full name *" error={errors.name}><input className={inputCls} value={form.name} onChange={set('name')} placeholder="Your name" /></Field>
                <Field label="Email *" error={errors.email}><input type="email" className={inputCls} value={form.email} onChange={set('email')} placeholder="you@example.com" /></Field>
                <Field label="Phone *" error={errors.phone}><input type="tel" className={inputCls} value={form.phone} onChange={set('phone')} placeholder="+91 ..." /></Field>
                <Field label="Experience *" error={errors.level}>
                  <select className={inputCls} value={form.level} onChange={set('level')}>
                    <option value="">Select experience</option>
                    {LEVELS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </Field>
                <Field label="Preferred industry">
                  <select className={inputCls} value={form.area} onChange={set('area')}>
                    <option value="">Any industry</option>
                    {INDUSTRIES.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </Field>
                <Field label="Role you're looking for"><input className={inputCls} value={form.role} onChange={set('role')} placeholder="e.g. Java Developer, HR Executive" /></Field>
              </div>
              <button className="shine group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-st-coral-deep px-8 py-4 font-semibold text-white shadow-lg shadow-st-coral/30 transition hover:-translate-y-0.5 hover:bg-st-rose sm:w-auto">
                Send my profile <Send size={18} className="transition group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
        </div>
      </div>
    </section>
  )
}

export function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-st-ink">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-st-rose">{error}</span>}
    </label>
  )
}
