import { ArrowRight, Layers, SlidersHorizontal, Headset, Network, ShieldCheck, Timer, Shuffle, MapPinned } from 'lucide-react'
import { WHY, IMAGES, COMMITMENT } from '../data'
import { SmartImg, Tilt } from './ui'

const ICONS = [Layers, SlidersHorizontal, Headset, Network, ShieldCheck, Timer, Shuffle, MapPinned]
const TONES = [
  { icon: 'bg-st-orange text-st-night', bar: 'bg-st-orange' },
  { icon: 'bg-st-blue-deep text-white', bar: 'bg-st-blue-deep' },
  { icon: 'bg-st-coral-deep text-white', bar: 'bg-st-coral-deep' },
  { icon: 'bg-st-teal-deep text-white', bar: 'bg-st-teal-deep' },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="relative bg-gradient-to-b from-white to-st-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Feature card */}
        <div className="reveal from-left relative flex flex-col overflow-hidden rounded-[2rem] bg-st-ink text-white lg:sticky lg:top-28 lg:self-start">
          <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-st-orange/25 blur-3xl" />
          <div className="relative p-8 sm:p-10">
            <span className="font-script text-2xl text-st-orange">Why Choose Source Trace Consulting?</span>
            <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">Your Recruitment Partner for Every Hiring Need</h2>
            <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
            <p className="mt-5 max-w-md text-white/75">
              Multi-industry expertise, customized strategies and dedicated support. {COMMITMENT}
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
                <span className="h-2 w-2 animate-pulse rounded-full bg-st-teal" /> Why partner with us
              </div>
            </div>
          </div>
        </div>

        {/* Reasons */}
        <div className="min-w-0">
        <div className="stagger -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2">
          {WHY.map((w, n) => {
            const Icon = ICONS[n]
            const t = TONES[n % TONES.length]
            return (
              <div key={w.title} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <Tilt max={6} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white p-6 ring-1 ring-slate-100 transition-shadow duration-500 hover:shadow-2xl sm:p-7">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.icon}`}>
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-st-ink">{w.title}</h3>
                  <p className="mb-5 mt-2 text-[15px] leading-relaxed text-slate-600">{w.text}</p>
                  <span aria-hidden className={`mt-auto block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-full ${t.bar}`} />
                </Tilt>
              </div>
            )
          })}
        </div>
        <p aria-hidden className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:hidden">Swipe to see more <ArrowRight size={14} /></p>
        </div>
      </div>
    </section>
  )
}
