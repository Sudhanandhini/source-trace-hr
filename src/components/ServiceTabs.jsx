import { useState } from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { SERVICES, to } from '../data'
import { BG, TXT } from './Services'
import { SectionTitle, SmartImg } from './ui'

/* Home page services: pick a tab to see one service at a time. The Services page lists all of them in full. */
export default function ServiceTabs() {
  const [active, setActive] = useState(0)
  const s = SERVICES[active]

  const onKey = (e) => {
    const last = SERVICES.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1, ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1, ArrowUp: active === 0 ? last : active - 1,
      Home: 0, End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
    document.getElementById(`svc-tab-${next}`)?.focus()
  }

  return (
    <section className="mt-16 bg-gradient-to-b from-st-cream to-white py-16 lg:mt-24 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Our services" title="Comprehensive Recruitment Solutions"
          sub="Specialist hiring across Healthcare, IT, Corporate, Sales and Non-IT. Pick a service to see how we help." />

        <div role="tablist" aria-label="Services" onKeyDown={onKey}
          className="reveal flex flex-wrap justify-center gap-2 sm:gap-3">
          {SERVICES.map((x, n) => (
            <button key={x.key} id={`svc-tab-${n}`} role="tab" aria-selected={active === n} aria-controls="svc-panel" tabIndex={active === n ? 0 : -1} onClick={() => setActive(n)}
              className={`rounded-full border-2 px-4 py-2.5 text-sm font-semibold transition sm:px-5 ${active === n ? `${BG[x.color]} border-transparent text-white shadow-lg` : 'border-st-ink/15 bg-white text-st-ink hover:border-st-ink/40'}`}>
              {x.short}
            </button>
          ))}
        </div>

        <div key={s.key} id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`}
          className="mt-10 grid animate-fadein items-center gap-10 overflow-hidden rounded-3xl bg-white p-6 shadow-xl shadow-st-ink/5 sm:p-10 lg:min-h-[500px] lg:grid-cols-2">
          <div>
            <span className={`text-sm font-bold uppercase tracking-widest ${TXT[s.color]}`}>0{active + 1} / 0{SERVICES.length}</span>
            <h3 className="mt-2 text-2xl font-bold text-st-ink sm:text-3xl">{s.title}</h3>
            <p className="mt-4 leading-relaxed text-slate-600">{s.text}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm font-medium text-st-ink">
                  <CheckCircle2 size={18} className={`shrink-0 ${TXT[s.color]}`} /> {p}
                </li>
              ))}
            </ul>
            <a href={to('hire-talent', `?service=${s.key}`)} className={`shine group mt-8 inline-flex items-center gap-2 rounded-full ${BG[s.color]} px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg`}>
              Enquire about this service <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
          </div>
          <div className="relative">
            <div aria-hidden className={`absolute -right-3 -top-3 h-full w-full rounded-2xl ${BG[s.color]} opacity-20`} />
            <div className="relative overflow-hidden rounded-2xl"><SmartImg src={s.image} alt="" className="aspect-[4/3] w-full animate-zoomin object-cover" /></div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a href={to('services')} className="group inline-flex items-center gap-2 font-semibold text-st-blue-deep hover:underline">
            See all services and hiring models <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
