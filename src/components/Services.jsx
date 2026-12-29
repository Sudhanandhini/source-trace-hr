import { CheckCircle2, ArrowRight, ArrowDown, UserPlus, UsersRound, Crown, Workflow, Building, CalendarClock, ClipboardCheck } from 'lucide-react'
import { SERVICES, SOLUTIONS, to } from '../data'
import { SmartImg, Tilt } from './ui'

export const BG = { 'st-blue': 'bg-st-blue-deep', 'st-teal': 'bg-st-teal-deep', 'st-orange': 'bg-st-orange text-st-night!', 'st-coral': 'bg-st-coral-deep', 'st-ink': 'bg-st-ink' }
export const TXT = { 'st-blue': 'text-st-blue-deep', 'st-teal': 'text-st-teal-deep', 'st-orange': 'text-st-orange-deep', 'st-coral': 'text-st-coral-deep', 'st-ink': 'text-st-ink' }
export const SOL_ICONS = [UserPlus, UsersRound, Crown, Workflow, Building, CalendarClock, ClipboardCheck]
const SOL_TONES = [
  { icon: 'bg-st-orange text-st-night', num: 'text-st-orange/30', bar: 'bg-st-orange' },
  { icon: 'bg-st-blue-deep text-white', num: 'text-st-blue/25', bar: 'bg-st-blue-deep' },
  { icon: 'bg-st-coral-deep text-white', num: 'text-st-coral/30', bar: 'bg-st-coral-deep' },
  { icon: 'bg-st-teal-deep text-white', num: 'text-st-teal/30', bar: 'bg-st-teal-deep' },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <a href={`#${s.key}`} className="inline-flex items-center gap-2 rounded-full border-2 border-st-ink/15 bg-white px-4 py-2 text-sm font-semibold text-st-ink transition hover:border-st-ink/40 sm:px-5 sm:py-2.5">
                  {s.short} <ArrowDown size={14} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {SERVICES.map((s, n) => (
            <article key={s.key} id={s.key} className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={n % 2 ? 'lg:order-last' : ''}>
                <h2 className="text-2xl font-bold text-st-ink sm:text-3xl">{s.title}</h2>
                <p className="mt-4 leading-relaxed text-slate-600">{s.text}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm font-medium text-st-ink">
                      <CheckCircle2 size={18} className={`shrink-0 ${TXT[s.color]}`} /> {p}
                    </li>
                  ))}
                </ul>
                <a href={to('hire-talent', `?service=${s.key}`)} className={`shine group mt-8 inline-flex items-center gap-2 rounded-full ${BG[s.color]} px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg`}>
                  Hire {s.short} talent <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </a>
              </div>
              <div className="relative">
                <div aria-hidden className={`absolute -right-3 -top-3 h-full w-full rounded-2xl ${BG[s.color]} opacity-20`} />
                <SmartImg src={s.image} alt="" className="relative aspect-[4/3] w-full rounded-2xl object-cover" />
              </div>
            </article>
          ))}
        </div>

        {/* Key recruitment solutions */}
        <div className="mt-24 lg:mt-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div className="reveal from-left">
              <span className="font-script text-2xl text-st-coral-deep">How we can help</span>
              <h2 className="mt-1 text-3xl font-bold text-st-ink sm:text-4xl">Our Key Recruitment Solutions</h2>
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
                    <h3 className="mt-6 text-lg font-bold text-st-ink">{x.title}</h3>
                    <p className="mb-5 mt-2 text-sm leading-relaxed text-slate-600">{x.text}</p>
                    <span aria-hidden className={`mt-auto block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-full ${t.bar}`} />
                  </Tilt>
                </div>
              )
            })}
            <a href={to('contact')} className="shine group flex w-[78%] shrink-0 snap-start sm:w-auto flex-col justify-between rounded-[1.75rem] bg-st-ink p-6 text-white shadow-xl shadow-st-ink/20 transition hover:-translate-y-1 sm:p-7">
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
