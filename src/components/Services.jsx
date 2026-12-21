import { CheckCircle2, ArrowRight, UserPlus, UsersRound, Crown, Workflow, Building, CalendarClock, ClipboardCheck } from 'lucide-react'
import { SERVICES, SOLUTIONS } from '../data'
import { SectionTitle, SmartImg, Tilt } from './ui'

const BG = { 'st-blue': 'bg-st-blue-deep', 'st-teal': 'bg-st-teal-deep', 'st-orange': 'bg-st-orange text-st-night!', 'st-coral': 'bg-st-coral-deep', 'st-ink': 'bg-st-ink' }
const TXT = { 'st-blue': 'text-st-blue-deep', 'st-teal': 'text-st-teal-deep', 'st-orange': 'text-st-orange-deep', 'st-coral': 'text-st-coral-deep', 'st-ink': 'text-st-ink' }
const SOL_ICONS = [UserPlus, UsersRound, Crown, Workflow, Building, CalendarClock, ClipboardCheck]
const SOL_TONES = [
  { icon: 'bg-st-orange text-st-night', num: 'text-st-orange/30', bar: 'bg-st-orange' },
  { icon: 'bg-st-blue-deep text-white', num: 'text-st-blue/25', bar: 'bg-st-blue-deep' },
  { icon: 'bg-st-coral-deep text-white', num: 'text-st-coral/30', bar: 'bg-st-coral-deep' },
  { icon: 'bg-st-teal-deep text-white', num: 'text-st-teal/30', bar: 'bg-st-teal-deep' },
]

export default function Services({ active, setActive }) {
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (e.key === 'Home' || e.key === 'End' || d) {
      e.preventDefault()
      const n = e.key === 'Home' ? 0 : e.key === 'End' ? SERVICES.length - 1 : (active + d + SERVICES.length) % SERVICES.length
      setActive(n)
      document.getElementById(`svc-tab-${n}`)?.focus()
    }
  }
  const s = SERVICES[active]

  return (
    <section id="services" className="relative bg-gradient-to-b from-st-cream to-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Our Recruitment Services" title="Comprehensive Recruitment Solutions"
          sub="Specialist hiring across Healthcare, IT, Corporate, Sales and Non-IT — pick a service to see how we help." />

        <div className="reveal -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_80%,transparent)] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 sm:[mask-image:none]" role="tablist" aria-label="Services" onKeyDown={onKey}>
          {SERVICES.map((x, n) => (
            <button key={x.key} id={`svc-tab-${n}`} role="tab" aria-selected={active === n} aria-controls="svc-panel" tabIndex={active === n ? 0 : -1} onClick={() => setActive(n)}
              className={`shrink-0 rounded-full border-2 px-5 py-2.5 text-sm font-semibold transition ${active === n ? `${BG[x.color]} border-transparent text-white shadow-lg` : 'border-st-ink/15 bg-white text-st-ink hover:border-st-ink/40'}`}>
              {x.short}
            </button>
          ))}
        </div>

        <div key={s.key} id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`} className="mt-10 grid items-center gap-10 overflow-hidden rounded-3xl bg-white p-6 shadow-xl shadow-st-ink/5 sm:p-10 lg:grid-cols-2 animate-fadein">
          <div>
            <span className={`text-sm font-bold uppercase tracking-widest ${TXT[s.color]}`}>0{active + 1} / 0{SERVICES.length}</span>
            <h3 className="mt-2 text-2xl font-bold text-st-ink sm:text-3xl">{s.title}</h3>
            <p className="mt-4 leading-relaxed text-slate-600">{s.text}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm font-medium text-st-ink">
                  <CheckCircle2 size={18} className={TXT[s.color]} /> {p}
                </li>
              ))}
            </ul>
            <a href="#contact" className={`shine group mt-8 inline-flex items-center gap-2 rounded-full ${BG[s.color]} px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg`}>
              Enquire about this service <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
          </div>
          <div className="relative">
            <div className={`absolute -right-3 -top-3 h-full w-full rounded-2xl ${BG[s.color]} opacity-20`} />
            <div className="relative overflow-hidden rounded-2xl"><SmartImg src={s.image} alt={s.title} className="aspect-[4/3] w-full animate-zoomin object-cover" /></div>
          </div>
        </div>

        {/* Key recruitment solutions */}
        <div className="mt-24 lg:mt-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div className="reveal from-left">
              <span className="font-script text-2xl text-st-coral-deep">How we can help</span>
              <h3 className="mt-1 text-3xl font-bold text-st-ink sm:text-4xl">Our Key Recruitment Solutions</h3>
              <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
            </div>
            <p className="reveal from-right text-slate-600 lg:pb-1">
              Flexible hiring models for every requirement — a single niche role, a leadership search or a large-scale
              hiring project.
            </p>
          </div>

          <div className="stagger -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((x, n) => {
              const Icon = SOL_ICONS[n]
              const t = SOL_TONES[n % SOL_TONES.length]
              return (
                <div key={x.title} className="w-[78%] shrink-0 snap-start sm:w-auto">
                  <Tilt max={6} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white p-6 ring-1 ring-slate-100 transition-shadow duration-500 hover:shadow-2xl sm:p-7">
                    <div className="flex items-start justify-between">
                      <span className={`grid h-12 w-12 place-items-center rounded-2xl shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.icon}`}>
                        <Icon size={22} />
                      </span>
                      <span className={`font-display text-4xl font-extrabold leading-none ${t.num}`}>0{n + 1}</span>
                    </div>
                    <h4 className="mt-6 text-lg font-bold text-st-ink">{x.title}</h4>
                    <p className="mb-5 mt-2 text-sm leading-relaxed text-slate-600">{x.text}</p>
                    <span aria-hidden className={`mt-auto block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-full ${t.bar}`} />
                  </Tilt>
                </div>
              )
            })}
            <a href="#contact" className="shine group flex w-[78%] shrink-0 snap-start sm:w-auto flex-col justify-between rounded-[1.75rem] bg-st-ink p-6 text-white shadow-xl shadow-st-ink/20 transition hover:-translate-y-1 sm:p-7">
              <span className="font-script text-2xl text-st-orange">Not sure which fits?</span>
              <span className="mt-6 inline-flex items-center gap-2 text-lg font-bold">
                Talk to our team <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </span>
            </a>
          </div>
          <p aria-hidden className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:hidden">Swipe to see more <ArrowRight size={14} /></p>
        </div>
      </div>
    </section>
  )
}
