import { useEffect, useRef, useState } from 'react'
import {
  HeartPulse, Cpu, Landmark, ShoppingBasket, Store, RadioTower, Factory, HardHat, Headphones, Truck, Layers, ArrowRight, ChevronRight,
} from 'lucide-react'
import { INDUSTRIES, LEVELS, to } from '../data'
import { SectionTitle, SmartImg, reducedMotion } from './ui'

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&h=800&q=75`

export const INFO = {
  'Healthcare': { icon: HeartPulse, image: img('photo-1519494026892-80bbd2d6fd0d'), roles: ['Doctors', 'Specialists', 'Nurses', 'Paramedical'],
    text: 'Doctors, specialists, intensivists, RMOs, nurses and paramedical staff for hospitals, healthcare organizations and medical institutions.' },
  'IT & Technology': { icon: Cpu, image: img('photo-1517694712202-14dd9538aa97'), roles: ['Developers', 'Engineers', 'Tech support', 'IT infra'],
    text: 'Technical and non-technical talent for software development, engineering, technical support, IT infrastructure and specialized positions.' },
  'BFSI': { icon: Landmark, image: img('photo-1554224155-6726b3ff858f'), roles: ['Relationship managers', 'Sales', 'Operations'],
    text: 'Sales, relationship management and operations talent for banking, financial services and insurance companies.' },
  'FMCG': { icon: ShoppingBasket, image: img('photo-1542838132-92c53300491e'), roles: ['Sales', 'Field force', 'Business development'],
    text: 'Sales, field force and business development professionals for fast-moving consumer goods brands.' },
  'Retail': { icon: Store, image: img('photo-1441986300917-64674bd600d8'), roles: ['Store teams', 'Sales', 'Operations'],
    text: 'Store, sales and operations teams for retail businesses — from individual positions to bulk hiring.' },
  'Telecom': { icon: RadioTower, image: img('photo-1544197150-b99a580bb7a8'), roles: ['Sales', 'Technical', 'Customer support'],
    text: 'Sales, technical and customer support professionals for telecom companies.' },
  'Manufacturing': { icon: Factory, image: img('photo-1567789884554-0b844b597180'), roles: ['Plant', 'Production', 'Quality'],
    text: 'Plant, production, engineering and quality professionals for manufacturing organizations.' },
  'Engineering': { icon: HardHat, image: img('photo-1504307651254-35680f356dfd'), roles: ['Design', 'Site', 'Projects'],
    text: 'Engineers and project professionals across design, site and project management roles.' },
  'BPO / ITES': { icon: Headphones, image: img('photo-1587560699334-cc4ff634909a'), roles: ['Voice', 'Non-voice', 'Team leaders'],
    text: 'Voice and non-voice executives, team leaders and managers — including high-volume hiring.' },
  'Logistics': { icon: Truck, image: img('photo-1586528116311-ad8dd3c8310d'), roles: ['Operations', 'Fleet', 'Warehouse'],
    text: 'Operations, fleet and warehouse professionals for logistics and supply-chain businesses.' },
}

const LADDER = [
  { h: 'h-14', fill: 'from-st-teal to-st-teal-deep' },
  { h: 'h-24', fill: 'from-st-blue to-st-blue-deep' },
  { h: 'h-36', fill: 'from-st-purple to-st-ink' },
]

const ROTATE_MS = 5000

// Links such as /industries/?sector=BFSI#industries open on that sector
const LINKED = INDUSTRIES.indexOf(new URLSearchParams(window.location.search).get('sector'))

export default function Industries() {
  const [active, setActive] = useState(Math.max(0, LINKED))
  const [paused, setPaused] = useState(false)
  const auto = LINKED < 0 && !reducedMotion()
  const name = INDUSTRIES[active]
  const info = INFO[name] ?? { icon: Layers, roles: [], text: '' }
  const Icon = info.icon
  const next = () => setActive((n) => (n + 1) % INDUSTRIES.length)
  const listRef = useRef(null)

  // Phones: the tab list scrolls sideways — keep the active chip in view (without moving the page)
  useEffect(() => {
    const list = listRef.current
    const tab = document.getElementById(`ind-tab-${active}`)
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }, [active])

  const onKey = (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (active + d + INDUSTRIES.length) % INDUSTRIES.length
    setActive(n)
    document.getElementById(`ind-tab-${n}`)?.focus()
  }

  return (
    <section id="industries" className="relative overflow-hidden bg-white pt-20 lg:pt-28">
      <div aria-hidden className="ind-drift absolute -left-32 top-24 h-80 w-80 rounded-full bg-st-teal/10 blur-3xl" />
      <div aria-hidden className="ind-drift absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-st-blue/10 blur-3xl [animation-delay:-6s]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Industries we serve" title="Find Your Sector"
          sub="Pick an industry to see the roles we recruit for." />

        {/* Industry explorer */}
        <div className="reveal grid gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-6"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>

          {/* List */}
          <div ref={listRef} role="tablist" aria-label="Industries" aria-orientation="vertical" onKeyDown={onKey}
            className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0">
            {INDUSTRIES.map((n, i) => {
              const on = i === active
              const I = INFO[n]?.icon ?? Layers
              return (
                <button key={n} id={`ind-tab-${i}`} role="tab" aria-selected={on} aria-controls="ind-panel" tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-left transition-all duration-500 lg:w-full ${on ? 'bg-st-ink text-white shadow-xl shadow-st-ink/20 lg:translate-x-2' : 'bg-st-cream/70 text-st-ink hover:bg-st-cream lg:bg-transparent lg:hover:translate-x-1'}`}>
                  <span className={`hidden w-6 font-display text-xs font-bold lg:block ${on ? 'text-white/50' : 'text-slate-400'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition duration-500 ${on ? 'bg-white/15 text-st-teal' : 'bg-white text-st-blue-deep ring-1 ring-st-ink/10 group-hover:text-st-teal-deep'}`}>
                    <I size={18} />
                  </span>
                  <span className="whitespace-nowrap font-semibold">{n}</span>
                  <ChevronRight size={18} className={`ml-auto hidden transition duration-500 lg:block ${on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'}`} />
                  {/* auto-advance progress */}
                  {on && auto && (
                    <span aria-hidden key={active} onAnimationEnd={next}
                      className="ind-progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-st-teal via-st-blue to-st-orange"
                      style={{ animationDuration: `${ROTATE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
                  )}
                </button>
              )
            })}
          </div>

          {/* Panel */}
          <div id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${active}`} aria-live="polite"
            className="relative overflow-hidden rounded-[2rem] bg-st-ink shadow-2xl shadow-st-ink/20 sm:min-h-[500px] lg:min-h-0">
            <div key={name} className="absolute inset-0">
              <SmartImg src={info.image} alt="" className="h-full w-full animate-zoomin object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-st-night via-st-night/75 to-st-ink/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-st-ink/60 to-transparent" />

            {/* counter */}
            <div className="absolute right-6 top-6 flex items-baseline gap-1 rounded-full bg-white/10 px-4 py-1.5 font-display text-white backdrop-blur">
              <span className="text-lg font-extrabold">{String(active + 1).padStart(2, '0')}</span>
              <span className="text-xs text-white/60">/ {String(INDUSTRIES.length).padStart(2, '0')}</span>
            </div>

            <div key={`c-${name}`} className="ind-copy relative p-6 pt-40 text-white sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-10">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-st-teal to-st-blue shadow-lg">
                <Icon size={26} />
              </span>
              <h3 className="mt-5 text-3xl font-extrabold sm:text-4xl">{name}</h3>
              <p className="mt-3 max-w-xl text-white/80">{info.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {info.roles.map((r) => (
                  <li key={r} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-medium backdrop-blur">{r}</li>
                ))}
              </ul>
              <a href={to('hire-talent', `?industry=${encodeURIComponent(name)}`)} className="shine group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-st-ink transition hover:-translate-y-0.5 hover:bg-st-orange hover:text-st-night">
                Hire for {name} <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Career ladder */}
        <div className="reveal relative mt-12 overflow-hidden rounded-[2rem] bg-st-cream px-6 py-8 sm:px-10 lg:mt-16">
          <div className="relative grid items-end gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="md:self-center">
              <span className="font-script text-2xl text-st-coral-deep">Hiring for every level</span>
              <h3 className="mt-1 text-2xl font-bold text-st-ink sm:text-3xl">From first roles to leadership</h3>
              <p className="mt-3 max-w-md text-slate-600">Junior, mid-level and senior-level positions, plus niche and executive search for leadership roles.</p>
              <a href={to('hire-talent')} className="group mt-5 inline-flex items-center gap-2 font-semibold text-st-blue-deep">
                Discuss your requirement <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
            </div>
            <ol className="grid grid-cols-3 items-end gap-3 sm:gap-5">
              {LEVELS.map((l, n) => (
                <li key={l} className="flex flex-col items-stretch text-center">
                  <span className="mb-2 text-sm font-semibold leading-tight text-st-ink sm:text-base">{l}</span>
                  <span style={{ '--i': n }} className={`ladder-step relative block ${LADDER[n].h} rounded-t-2xl bg-gradient-to-t ${LADDER[n].fill} shadow-lg`}>
                    <span className="absolute inset-x-0 top-3 font-display text-2xl font-extrabold text-white/40">0{n + 1}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div aria-hidden="true" className="mt-16 overflow-hidden border-y border-slate-100 bg-white py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {[...INDUSTRIES, ...INDUSTRIES].map((i, n) => (
            <span key={n} className="flex items-center gap-12 whitespace-nowrap text-xl font-semibold text-st-ink/70">
              {i} <span className={`h-2 w-2 rounded-full ${['bg-st-teal', 'bg-st-blue', 'bg-st-coral', 'bg-st-orange'][n % 4]}`} />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
