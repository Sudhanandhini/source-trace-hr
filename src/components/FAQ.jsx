import { useState } from 'react'
import { Plus, Phone, Mail } from 'lucide-react'
import { CONTACT, INDUSTRIES } from '../data'
import { SectionTitle } from './ui'

const FAQS = [
  { q: 'Which industries do you recruit for?', a: `We hire across ${INDUSTRIES.join(', ')} and more — for IT as well as Non-IT roles.` },
  { q: 'Do you hire at all experience levels?', a: 'Yes. From freshers and entry-level roles to middle management, specialist technical skills and senior leadership — including single “hard-to-fill” positions and large-volume hiring.' },
  { q: 'Where do you place candidates?', a: 'We are based in Bangalore and place candidates in positions PAN India.' },
  { q: 'How do I apply for a job as a candidate?', a: 'Use the “Submit your profile” form in the Careers section, or email your resume directly to ' + CONTACT.email + '.' },
  { q: 'How are candidates screened?', a: 'Candidates go through thorough initial screening against your organisation’s set standards, followed by verification, short-listing and evaluation before final selection.' },
  { q: 'When can I reach your team?', a: `${CONTACT.hours}. Call ${CONTACT.phone} or email ${CONTACT.email}.` },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-st-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle align="left" eyebrow="Questions?" title="Frequently Asked Questions"
            sub="Quick answers for employers and job seekers. Can’t find what you’re looking for? Talk to us directly." />
          <div className="reveal -mt-4 rounded-3xl bg-st-ink p-6 text-white shadow-xl">
            <p className="font-display text-lg font-semibold">Still have a question?</p>
            <p className="mt-1 text-sm text-white/70">{CONTACT.hours}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-st-orange px-5 py-2.5 text-sm font-semibold text-st-night transition hover:-translate-y-0.5 hover:bg-white">
                <Phone size={16} /> Call us
              </a>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10">
                <Mail size={16} /> Email
              </a>
            </div>
          </div>
        </div>
        <div className="stagger space-y-3 lg:pt-2">
          {FAQS.map((f, n) => {
            const isOpen = open === n
            return (
              <div key={f.q} className={`overflow-hidden rounded-2xl bg-white ring-1 transition ${isOpen ? 'shadow-lg ring-st-teal/40' : 'ring-slate-100'}`}>
                <button onClick={() => setOpen(isOpen ? -1 : n)} aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-st-ink">
                  {f.q}
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? 'rotate-45 bg-st-coral-deep text-white' : 'bg-st-cream text-st-coral-deep'}`}>
                    <Plus size={18} />
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden"><p className="px-6 pb-5 text-slate-600">{f.a}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
