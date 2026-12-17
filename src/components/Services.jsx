import { CheckCircle2, ArrowRight, Users, UserCheck, Filter, Award } from 'lucide-react'
import { SERVICES, WHY, INDUSTRIES, IMAGES } from '../data'
import { SectionTitle, SmartImg, Tilt } from './ui'

const BG = { 'st-blue': 'bg-st-blue-deep', 'st-teal': 'bg-st-teal-deep', 'st-orange': 'bg-st-orange text-st-night!', 'st-coral': 'bg-st-coral-deep', 'st-ink': 'bg-st-ink' }
const TXT = { 'st-blue': 'text-st-blue-deep', 'st-teal': 'text-st-teal-deep', 'st-orange': 'text-st-orange-deep', 'st-coral': 'text-st-coral-deep', 'st-ink': 'text-st-ink' }
const WHY_ICONS = [Users, UserCheck, Filter, Award]
const WHY_TONES = [
  { card: 'bg-white ring-slate-100', icon: 'bg-st-orange text-st-night', num: 'text-st-orange/30', bar: 'bg-st-orange' },
  { card: 'bg-st-blue/[.06] ring-st-blue/10', icon: 'bg-st-blue-deep text-white', num: 'text-st-blue/25', bar: 'bg-st-blue-deep' },
  { card: 'bg-st-coral/[.07] ring-st-coral/10', icon: 'bg-st-coral-deep text-white', num: 'text-st-coral/30', bar: 'bg-st-coral-deep' },
  { card: 'bg-white ring-slate-100', icon: 'bg-st-teal-deep text-white', num: 'text-st-teal/30', bar: 'bg-st-teal-deep' },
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
    <section id="services" className="relative bg-gradient-to-b from-st-cream to-white pt-20 lg:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="What we do" title="Our Services"
          sub="End-to-end human resource solutions — pick a service to see how we help." />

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

        {/* Why us — bento */}
        <div className="mt-24 grid gap-5 lg:mt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Feature card */}
          <div className="reveal from-left relative flex flex-col overflow-hidden rounded-[2rem] bg-st-ink text-white">
            <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-st-orange/25 blur-3xl" />
            <div className="relative p-8 sm:p-10">
              <span className="font-script text-2xl text-st-orange">The Source Trace difference</span>
              <h2 className="mt-1 text-4xl font-bold sm:text-5xl">Why Us?</h2>
              <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
              <p className="mt-5 max-w-md text-white/75">
                A specialised team, a thorough screening process and experienced professionals — so every hire fits
                your team and your standards.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact" className="shine group inline-flex items-center gap-2 rounded-full bg-st-orange px-6 py-3 text-sm font-semibold text-st-night transition hover:-translate-y-0.5 hover:bg-white">
                  Start hiring <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </a>
                <a href="#careers" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition hover:bg-white/10">
                  Looking for a job?
                </a>
              </div>
            </div>
            <div className="relative mt-auto px-8 pb-8 sm:px-10 sm:pb-10">
              <div className="relative overflow-hidden rounded-3xl">
                <SmartImg src={IMAGES.why} alt="Recruitment consultants meeting with a client" className="aspect-[16/9] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-st-ink/70 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-st-ink shadow-lg">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-st-teal" /> Screened against your standards
                </div>
              </div>
            </div>
          </div>

          {/* Reasons */}
          <div className="stagger grid gap-5 sm:grid-cols-2">
            {WHY.map((w, n) => {
              const Icon = WHY_ICONS[n]
              const t = WHY_TONES[n]
              return (
                <div key={w.title}>
                  <Tilt max={6} className={`group flex h-full flex-col overflow-hidden rounded-[2rem] p-7 ring-1 transition-shadow duration-500 hover:shadow-2xl sm:p-8 ${t.card}`}>
                    <div className="flex items-start justify-between">
                      <span className={`grid h-14 w-14 place-items-center rounded-2xl shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.icon}`}>
                        <Icon size={26} />
                      </span>
                      <span className={`font-display text-5xl font-bold italic leading-none ${t.num}`}>0{n + 1}</span>
                    </div>
                    <h3 className="mt-8 text-xl font-bold text-st-ink">{w.title}</h3>
                    <p className="mb-6 mt-2 text-[15px] leading-relaxed text-slate-600">{w.text}</p>
                    <span aria-hidden className={`mt-auto block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-full ${t.bar}`} />
                  </Tilt>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Industries marquee */}
      <div className="mt-24 overflow-hidden border-y border-slate-100 bg-white py-6" aria-label="Industries we hire for">
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {[...INDUSTRIES, ...INDUSTRIES].map((i, n) => (
            <span key={n} className="flex items-center gap-12 whitespace-nowrap text-xl font-semibold text-st-ink/70">
              {i} <span className={`h-2 w-2 rounded-full ${['bg-st-orange text-st-night!', 'bg-st-blue-deep', 'bg-st-coral-deep', 'bg-st-teal-deep'][n % 4]}`} />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
