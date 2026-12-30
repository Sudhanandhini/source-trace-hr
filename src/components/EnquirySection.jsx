import { Phone, Mail } from 'lucide-react'
import { CONTACT } from '../data'
import EnquiryForm from './EnquiryForm'
import { EmailText } from './ui'

/* Navy "what happens next" panel beside a form */
export default function EnquirySection({ id = 'enquiry', kind, initial, title, steps }) {
  return (
    <section id={id} className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-st-ink/10 ring-1 ring-slate-100 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <aside className="order-last bg-st-ink p-6 text-white sm:p-10 lg:order-first">
            <h2 className="text-2xl font-bold">{title}</h2>
            <ol className="mt-7 space-y-6">
              {steps.map(({ title: t, text }, n) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-st-orange font-display text-sm font-bold text-st-night">{n + 1}</span>
                  <div>
                    <h3 className="pt-1.5 font-semibold leading-6">{t}</h3>
                    <p className="text-sm leading-relaxed text-white/75">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-9 border-t border-white/15 pt-6 text-sm">
              <p className="text-white/75">Prefer to talk? {CONTACT.hours}</p>
              <a href={CONTACT.phoneHref} className="mt-4 flex items-center gap-3 font-semibold hover:text-st-orange"><Phone size={16} /> {CONTACT.phone}</a>
              <a href={`mailto:${CONTACT.email}`} className="mt-3 flex items-center gap-3 font-semibold hover:text-st-orange"><Mail size={16} className="shrink-0" /> <EmailText /></a>
            </div>
          </aside>
          <div className="p-5 sm:p-10 lg:p-12"><EnquiryForm kind={kind} initial={initial} /></div>
        </div>
      </div>
    </section>
  )
}
