import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Briefcase, Sparkles, ShieldCheck, MapPin, Layers, Phone } from 'lucide-react'
import { IMAGES, CONTACT, TAGLINE, TAGLINE_SHORT, to } from '../data'
import { SmartImg, Counter, reducedMotion } from './ui'

const WORDS = ['Healthcare Talent', 'IT Professionals', 'Corporate Hires', 'Sales Leaders', 'Non-IT Experts']

export default function Hero() {
  const [i, setI] = useState(0)
  const [m, setM] = useState({ x: 0, y: 0 })
  const raf = useRef(0)
  const onMove = (e) => {
    if (reducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 2 - 1
    const y = ((e.clientY - r.top) / r.height) * 2 - 1
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => setM({ x, y }))
  }
  const shift = (d) => ({ transform: `translate3d(${m.x * d}px, ${m.y * d}px, 0)` })

  useEffect(() => {
    if (reducedMotion()) return
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" onMouseMove={onMove}
      className="relative overflow-hidden bg-st-cream pt-[96px] lg:pt-[104px]">
      {/* Background: dot grid + soft logo-colour shapes */}
      <div aria-hidden className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(3,52,127,.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div aria-hidden style={shift(-25)} className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-st-orange/20 blur-3xl transition-transform duration-700 ease-out" />
      <div aria-hidden style={shift(30)} className="absolute -right-20 top-10 h-[28rem] w-[28rem] rounded-full bg-st-teal/15 blur-3xl transition-transform duration-700 ease-out" />
      <div aria-hidden style={shift(-15)} className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-st-coral/15 blur-3xl transition-transform duration-700 ease-out" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:pb-16 lg:pt-16 mb-4">
        {/* ---------- Copy ---------- */}
        <div className="stagger">
          <span className="badge-ring group relative inline-flex rounded-full p-[1.5px] shadow-lg shadow-st-orange/15">
            <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-st-ink">
              <span className="relative grid h-5 w-5 place-items-center">
                <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-st-orange/30 [animation-duration:2.4s]" />
                <Sparkles size={14} className="badge-twinkle relative text-st-orange-deep" />
              </span>
              {TAGLINE}
              <span aria-hidden className="badge-shine pointer-events-none absolute inset-y-0 -left-1/3 w-1/3" />
            </span>
          </span>

          {/* <p className="mt-5 font-display text-xl font-bold tracking-wide text-st-blue sm:text-2xl">{TAGLINE_SHORT}</p> */}

          <h1 className="mt-5 font-hero! text-[1.4rem] font-bold leading-[1.15] text-st-ink sm:text-[2.6rem] lg:text-[2.85rem]">
            We find the right
            <span className="sr-only">healthcare talent, IT professionals, corporate hires, sales leaders and Non-IT experts</span>
            <span aria-hidden="true" className="relative block h-[1.22em] overflow-hidden">
              {WORDS.map((w, n) => (
                <span key={w}
                  className={`absolute left-0 top-0 whitespace-nowrap pr-3 bg-gradient-to-r from-st-teal-deep via-st-blue to-st-purple bg-clip-text text-transparent transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${n === i ? 'translate-y-0 opacity-100' : n === (i - 1 + WORDS.length) % WORDS.length ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0'}`}>
                  {w}
                </span>
              ))}
            </span>
            for your business.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">
            We are a multi-industry recruitment consultancy specializing in Healthcare, IT, Corporate, Sales and
            Non-IT hiring. From niche and executive recruitment to bulk staffing requirements, we help organizations
            find the right talent through customized sourcing strategies, professional screening and dedicated hiring support.
          </p>
          <p className="mt-3 max-w-xl text-sm text-slate-600 sm:mt-4 sm:text-base">
            Serving businesses across India, we are committed to making recruitment efficient, reliable and result-oriented.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={to('hire-talent')} className="shine group inline-flex items-center gap-2 rounded-full bg-st-ink px-8 py-4 font-semibold text-white shadow-xl shadow-st-ink/25 transition hover:-translate-y-0.5 hover:bg-st-blue-deep">
              Hire Talent <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <a href={to('executive-search')} className="inline-flex items-center gap-2 rounded-full border-2 border-st-ink/15 bg-white px-8 py-[14px] font-semibold text-st-ink transition hover:-translate-y-0.5 hover:border-st-teal-deep hover:text-st-teal-deep">
              Executive Search
            </a>
            {/* <a href={to('careers')} className="inline-flex items-center gap-2 rounded-full border-2 border-st-ink/15 bg-white px-8 py-[14px] font-semibold text-st-ink transition hover:-translate-y-0.5 hover:border-st-teal-deep hover:text-st-teal-deep">
              <Briefcase size={18} /> Find a Job
            </a> */}
          </div>

          {/* <a href={CONTACT.phoneHref} className="group mt-8 inline-flex items-center gap-3 text-sm text-slate-600">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-st-teal/15 text-st-teal-deep transition group-hover:bg-st-teal-deep group-hover:text-white">
              <Phone size={16} />
            </span>
            <span>
              <span className="block font-semibold text-st-ink">{CONTACT.phone}</span>
              {CONTACT.hours}
            </span>
          </a> */}
        </div>

        {/* ---------- Visual composition ---------- */}
        <div aria-hidden="true" className="reveal from-right relative mx-auto w-full max-w-[520px]">
          {/* logo-colour quarter shapes behind the arch */}
          <div style={shift(-12)} className="absolute -left-4 top-10 h-28 w-28 rounded-tl-[4rem] bg-st-orange transition-transform duration-700 ease-out sm:-left-8" />
          <div style={shift(14)} className="absolute -right-2 top-0 h-24 w-24 rounded-tr-[4rem] bg-st-blue transition-transform duration-700 ease-out sm:-right-6" />
          <div style={shift(10)} className="absolute -bottom-4 right-6 h-24 w-24 rounded-br-[4rem] bg-st-coral transition-transform duration-700 ease-out" />
          <div style={shift(-10)} className="absolute bottom-16 -left-2 h-20 w-20 rounded-bl-[3rem] bg-st-teal transition-transform duration-700 ease-out sm:-left-6" />

          {/* main arch photo */}
          <div className="relative mx-auto w-[82%] overflow-hidden rounded-t-full rounded-b-[2.5rem] border-[10px] border-white bg-white shadow-2xl shadow-st-ink/20">
            <SmartImg src={IMAGES.hero} alt="" fetchPriority="high" className="aspect-[4/5] w-full object-cover object-[82%_center]" />
          </div>

          {/* secondary round photo */}
          <div style={shift(18)} className="absolute -bottom-6 -left-1 h-32 w-32 overflow-hidden rounded-full border-[6px] border-white shadow-xl transition-transform duration-500 ease-out sm:h-40 sm:w-40">
            <SmartImg src={IMAGES.heroSmall} alt="" className="h-full w-full object-cover" />
          </div>

          {/* floating cards */}
          <div style={shift(22)} className="absolute right-0 -top-2 hidden w-52 animate-float sm:block rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-st-ink/5 backdrop-blur transition-transform duration-500 ease-out sm:-right-8 lg:-right-2 min-[85rem]:-right-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-st-ink">
              <ShieldCheck size={18} className="text-st-teal-deep" /> Quality screening
            </div>
            <div className="mt-3 space-y-2">
              {[['Experience', 'w-full', 'bg-st-blue'], ['Skills', 'w-4/5', 'bg-st-teal'], ['Suitability', 'w-3/5', 'bg-st-yellow'], ['Communication', 'w-[70%]', 'bg-st-coral-deep']].map(([l, w, c]) => (
                <div key={l}>
                  <div className="flex justify-between text-[11px] text-slate-500"><span>{l}</span><span>✓</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className={`h-full rounded-full ${w} ${c}`} /></div>
                </div>
              ))}
            </div>
          </div>

          <div style={shift(-16)} className="absolute -left-2 top-[30%] flex items-center gap-3 rounded-2xl bg-white/95 px-3 py-2.5 sm:top-[38%] sm:px-4 sm:py-3 shadow-xl ring-1 ring-st-ink/5 backdrop-blur transition-transform duration-500 ease-out sm:-left-10">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-st-blue-deep text-white"><Layers size={18} /></span>
            <span className="text-sm leading-tight">
              <span className="block font-display text-lg font-bold text-st-ink">10+ industries</span>
              <span className="text-slate-500">Healthcare, IT & Non-IT</span>
            </span>
          </div>

          <div style={shift(12)} className="absolute bottom-10 right-2 flex items-center gap-3 rounded-2xl bg-st-ink px-3 py-2.5 sm:px-4 sm:py-3 text-white shadow-xl transition-transform duration-500 ease-out sm:-right-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-st-orange text-st-night"><MapPin size={18} /></span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold">Pan-India</span>
              <span className="text-white/70">recruitment</span>
            </span>
          </div>
        </div>
      </div>

      {/* ---------- Stats strip ---------- */}
      <div className="relative mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="stagger grid grid-cols-2 divide-st-ink/10 rounded-3xl bg-white shadow-xl shadow-st-ink/5 ring-1 ring-st-ink/5 md:grid-cols-4 md:divide-x">
          {[
            [<Counter to={5} key="a" />, 'Recruitment verticals', 'text-st-blue-deep'],
            [<Counter to={10} suffix="+" key="b" />, 'Industries served', 'text-st-teal-deep'],
            ['2022', 'Established', 'text-st-coral-deep'],
            ['Pan', 'India hiring support', 'text-st-orange-deep'],
          ].map(([v, l, c]) => (
            <div key={l} className="px-4 py-6 text-center">
              <div className={`font-display text-4xl font-extrabold ${c}`}>{v}</div>
              <div className="mt-1 text-sm text-slate-500">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
