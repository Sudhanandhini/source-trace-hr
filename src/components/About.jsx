import {
  Eye, Target, Flag, ThumbsUp, Timer, BadgeIndianRupee, Quote, TrendingUp, Award, Rocket, Clock, ArrowRight,
  Database, Users, Building2, LineChart, ClipboardList, Workflow, Activity, ShieldCheck, ListChecks, ClipboardCheck, Trophy, BadgeCheck,
} from 'lucide-react'
import { VALUES, FEATURES, IMAGES, INDUSTRIES } from '../data'
import { SectionTitle, SmartImg } from './ui'

const VMO = [
  { key: 'vision', label: 'Our Vision', icon: Eye, fill: 'bg-st-orange text-st-night', bar: 'bg-st-orange', text: 'Deliver world-class hiring solutions that anticipate and fulfil our clients’ workforce needs.' },
  { key: 'mission', label: 'Our Mission', icon: Target, fill: 'bg-st-coral-deep text-white', bar: 'bg-st-coral', text: 'Provide exceptional people who deliver extraordinary results.' },
  { key: 'objectives', label: 'Our Objectives', icon: Flag, fill: 'bg-st-teal-deep text-white', bar: 'bg-st-teal', text: 'Be the preferred service provider for organisations and job seekers.' },
]

const VALUE_CARDS = [
  { title: VALUES[0], icon: TrendingUp, fill: 'bg-st-orange', soft: 'bg-st-orange/15', ink: 'text-st-orange-deep', text: 'We keep refining how we source, screen and deliver — every hire teaches us something.',
    on: { icon: 'group-hover:bg-white/35 group-hover:text-st-night', num: 'group-hover:text-st-night/25', h: 'group-hover:text-st-night', p: 'group-hover:text-st-night/85' } },
  { title: VALUES[1], icon: Award, fill: 'bg-st-blue', soft: 'bg-st-blue/10', ink: 'text-st-blue-deep', text: 'Quality is built into every step, from requirement gathering to final selection.',
    on: { icon: 'group-hover:bg-white/20 group-hover:text-white', num: 'group-hover:text-white/30', h: 'group-hover:text-white', p: 'group-hover:text-white/90' } },
  { title: VALUES[2], icon: Rocket, fill: 'bg-st-coral', soft: 'bg-st-coral/10', ink: 'text-st-coral-deep', text: 'We mobilise the right people quickly so your teams are ready when you need them.',
    on: { icon: 'group-hover:bg-white/20 group-hover:text-white', num: 'group-hover:text-white/30', h: 'group-hover:text-white', p: 'group-hover:text-white/90' } },
  { title: VALUES[3], icon: Clock, fill: 'bg-st-teal', soft: 'bg-st-teal/10', ink: 'text-st-teal-deep', text: 'The right action at the right moment — so no opportunity or candidate slips away.',
    on: { icon: 'group-hover:bg-white/35 group-hover:text-st-night', num: 'group-hover:text-st-night/25', h: 'group-hover:text-st-night', p: 'group-hover:text-st-night/85' } },
]

const PROMISES = [
  { icon: ThumbsUp, title: 'Highest Quality of Service', text: 'Rigorous screening at every step', fill: 'bg-st-blue-deep text-white' },
  { icon: Timer, title: 'Shortest Lead Time', text: 'Fast turnaround on every requirement', fill: 'bg-st-orange text-st-night' },
  { icon: BadgeIndianRupee, title: 'Most Competitive Rates', text: 'Real value for every hiring budget', fill: 'bg-st-coral-deep text-white' },
]

const DATA_ICONS = [Users, Building2, LineChart, ClipboardList, Database]
const DATA_FEATURES = FEATURES.slice(0, 5).map((text, n) => ({ text, icon: DATA_ICONS[n] }))

const PIPELINE = [
  { text: 'Track all recruitment activity', icon: Activity, c: 'bg-st-orange text-st-night' },
  { text: 'Applicant verification', icon: ShieldCheck, c: 'bg-st-coral-deep text-white' },
  { text: 'Applicant short-listing', icon: ListChecks, c: 'bg-st-blue-deep text-white' },
  { text: 'Applicant evaluation', icon: ClipboardCheck, c: 'bg-st-teal-deep text-white' },
  { text: 'Final selection', icon: Trophy, c: 'bg-st-ink text-white' },
]

export default function About() {
  return (
    <section id="about" className="relative bg-white pt-20 lg:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Who we are" title="About Source Trace" />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal from-left relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-gradient-to-br from-st-orange to-st-coral" />
            <SmartImg src={IMAGES.about} alt="Source Trace recruitment team at work" className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-white px-6 py-4 shadow-xl sm:-right-6">
              <div className="font-script text-2xl text-st-rose">Hiring Minds</div>
              <div className="text-xs font-medium text-slate-500">since day one, PAN India</div>
            </div>
          </div>

          <div className="reveal from-right space-y-5 text-slate-600">
            <p className="text-lg font-medium text-st-ink">
              SourceTrace is a Bangalore-based Human Resource Sourcing and Staffing company. Our clients rely on us for
              their complete staffing requirements.
            </p>
            <p>
              We source candidates at every level — senior, middle management, specific technical skills or entry-level —
              and deliver the same quality irrespective of the size of the contract. From finding the most passionate
              individual to looking for an entire team, we are adept at helping your organisation find the best talent.
            </p>
            <p>
              We leverage sourcing and hiring technology, and our vast network across experience levels, so whether you
              are hiring freshers, experienced candidates or leadership talent — we make it happen.
            </p>
            <div className="stagger flex flex-wrap gap-2 pt-2">
              {INDUSTRIES.map((i) => (
                <span key={i} className="rounded-full border border-st-teal/30 bg-st-teal/5 px-3 py-1 text-xs font-medium text-st-ink">{i}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-14">
          <div className="reveal from-left">
            <span className="font-script text-2xl text-st-coral-deep">What we stand for</span>
            <h3 className="mt-1 text-3xl font-bold text-st-ink sm:text-4xl">Our Values</h3>
            <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
            <p className="mt-5 text-slate-600">
              Four principles guide every search, every screening and every placement we make.
            </p>
          </div>

          <div className="stagger grid gap-4 sm:grid-cols-2">
            {VALUE_CARDS.map(({ title, text, icon: Icon, fill, soft, ink, on }, n) => (
              <div key={title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-1 hover:border-transparent hover:shadow-2xl">
                {/* colour flood on hover */}
                <span aria-hidden className={`absolute -right-10 -top-10 h-28 w-28 rounded-full ${fill} scale-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[9]`} />
                <div className="relative flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${soft} ${ink} transition duration-500 ${on.icon}`}>
                    <Icon size={22} />
                  </span>
                  <span className={`font-display text-4xl font-bold italic text-slate-200 transition duration-500 ${on.num}`}>0{n + 1}</span>
                </div>
                <h4 className={`relative mt-5 text-xl font-bold text-st-ink transition duration-500 ${on.h}`}>{title}</h4>
                <p className={`relative mt-2 text-sm leading-relaxed text-slate-600 transition duration-500 ${on.p}`}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision / Mission / Objectives */}
        <div className="reveal relative mt-20 overflow-hidden rounded-[2rem] bg-st-ink px-6 py-14 sm:px-10 lg:mt-28 lg:px-14 lg:py-16">
          <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-st-teal/25 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-st-coral/20 blur-3xl" />
          <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:22px_22px]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="font-script text-2xl text-st-orange">Our purpose</span>
            <h3 className="mt-1 text-3xl font-bold text-white sm:text-4xl">Vision, Mission & Objectives</h3>
            <div className="brand-bar mx-auto mt-4 h-1 w-24 rounded-full" />
          </div>

          <div className="stagger relative mt-12 grid gap-5 md:grid-cols-3">
            {VMO.map(({ key, label, icon: Icon, fill, bar, text }) => (
              <article key={key}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[.06] p-7 backdrop-blur transition duration-500 hover:-translate-y-2 hover:bg-white/[.1]">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl ${fill} shadow-lg transition duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  <Icon size={26} />
                </span>
                <h4 className="mt-6 font-sans text-xs font-bold uppercase tracking-[.2em] text-white/60">{label}</h4>
                <p className="mt-3 font-display text-[1.4rem] leading-snug text-white">“{text}”</p>
                <span aria-hidden className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 ${bar} transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100`} />
              </article>
            ))}
          </div>
        </div>

        {/* Salient features */}
        <div className="mt-20 lg:mt-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div className="reveal from-left">
              <span className="font-script text-2xl text-st-coral-deep">How we work</span>
              <h3 className="mt-1 text-3xl font-bold text-st-ink sm:text-4xl">Salient Features of Our Organisation</h3>
              <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
            </div>
            <div className="reveal from-right lg:pb-1">
              <p className="text-slate-600">
                A complete, organised recruitment system — from manpower planning and requisitions through verification,
                evaluation and final selection.
              </p>
              <a href="#services" className="group mt-3 inline-flex items-center gap-2 font-semibold text-st-blue-deep">
                Explore our services <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Data & planning */}
            <div className="reveal from-left relative overflow-hidden rounded-[2rem] bg-st-ink p-7 text-white sm:p-9">
              <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-st-teal/25 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-st-orange text-st-night"><Database size={20} /></span>
                <div>
                  <h4 className="text-xl font-bold">Data & Planning</h4>
                  <p className="text-sm text-white/60">Everything organised, nothing lost</p>
                </div>
              </div>
              <ul className="stagger relative mt-7 divide-y divide-white/10">
                {DATA_FEATURES.map(({ text, icon: Icon }) => (
                  <li key={text} className="group flex items-center gap-4 py-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-st-orange transition group-hover:bg-st-orange group-hover:text-st-night">
                      <Icon size={17} />
                    </span>
                    <span className="text-[15px] text-white/85 transition group-hover:text-white">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recruitment pipeline */}
            <div className="reveal from-right relative overflow-hidden rounded-[2rem] bg-st-cream p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-st-teal-deep text-white"><Workflow size={20} /></span>
                <div>
                  <h4 className="text-xl font-bold text-st-ink">Recruitment Pipeline</h4>
                  <p className="text-sm text-slate-500">Every candidate, every step — tracked</p>
                </div>
              </div>

              <ol className="stagger relative mt-8 grid gap-5 sm:grid-cols-5 sm:gap-3">
                <span aria-hidden className="absolute left-[22px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-st-orange via-st-coral to-st-teal sm:hidden" />
                <span aria-hidden className="absolute left-[10%] right-[10%] top-[26px] hidden h-0.5 bg-gradient-to-r from-st-orange via-st-coral to-st-teal sm:block" />
                {PIPELINE.map(({ text, icon: Icon, c }, n) => (
                  <li key={text} className="group relative flex items-center gap-4 sm:flex-col sm:text-center">
                    <span className={`relative z-10 grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full ${c} shadow-lg ring-4 ring-st-cream transition duration-300 group-hover:scale-110 sm:h-[54px] sm:w-[54px]`}>
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-[11px] font-bold uppercase tracking-widest text-slate-500">Step {n + 1}</span>
                      <span className="mt-0.5 block text-sm font-semibold leading-snug text-st-ink">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white p-4 text-sm text-slate-600 ring-1 ring-st-ink/5">
                <BadgeCheck size={20} className="shrink-0 text-st-teal-deep" />
                Each step is checked against your organisation’s standards before a candidate moves forward.
              </div>
            </div>
          </div>
        </div>

        {/* Promises */}
        <div className="reveal mt-20 overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-st-ink/5 ring-1 ring-slate-100 lg:mt-28">
          <div className="brand-bar h-1.5" />
          <div className="stagger grid divide-y divide-slate-100 md:grid-cols-3 md:divide-x md:divide-y-0">
            {PROMISES.map(({ icon: Icon, title, text, fill }) => (
              <div key={title} className="group flex items-center gap-5 p-7 transition hover:bg-st-cream/60 sm:p-8">
                <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${fill} shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110`}>
                  <Icon size={28} />
                </span>
                <div>
                  <h4 className="text-lg font-bold leading-tight text-st-ink">{title}</h4>
                  <p className="mt-1 text-sm text-slate-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MD quote */}
      <div className="relative mt-20 overflow-hidden lg:mt-28">
        <SmartImg src={IMAGES.quote} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-st-ink/95 via-st-ink/80 to-st-blue/50" />
        <figure className="reveal relative mx-auto max-w-4xl px-6 py-20 text-center">
          <Quote size={44} className="mx-auto text-st-orange" />
          <blockquote className="mt-6 text-xl font-medium leading-relaxed text-white sm:text-2xl">
            SourceTrace is committed to the delivery of Quality, Value added, Innovative human resource and services that
            exceed expectations and build business success.
          </blockquote>
          <figcaption className="mt-6">
            <div className="font-semibold uppercase tracking-wider text-st-orange">Meenakshi Pandey</div>
            <div className="text-sm text-white/70">Managing Director</div>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
