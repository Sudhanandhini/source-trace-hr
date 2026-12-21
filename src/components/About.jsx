import {
  Eye, Target, Gem, Zap, Timer, Quote, Compass, Search, ShieldCheck, Headset, ArrowRight,
  Building2, ClipboardList, FileText, Briefcase, Handshake, Workflow, UserSearch, ListChecks, CalendarCheck, UserCheck, BadgeCheck,
} from 'lucide-react'
import { IMAGES, INDUSTRIES, MISSION, VISION, COMMITMENT } from '../data'
import { SectionTitle, SmartImg } from './ui'

const MV = [
  { key: 'mission', label: 'Our Mission', icon: Target, fill: 'bg-st-coral-deep text-white', bar: 'bg-st-coral', text: MISSION },
  { key: 'vision', label: 'Our Vision', icon: Eye, fill: 'bg-st-orange text-st-night', bar: 'bg-st-orange', text: VISION },
]

const APPROACH = [
  { title: 'Industry Understanding', icon: Compass, fill: 'bg-st-orange', soft: 'bg-st-orange/15', ink: 'text-st-orange-deep', text: 'We learn your sector, your roles and your business objectives before we start sourcing.',
    on: { icon: 'group-hover:bg-white/35 group-hover:text-st-night', num: 'group-hover:text-st-night/25', h: 'group-hover:text-st-night', p: 'group-hover:text-st-night/85' } },
  { title: 'Targeted Candidate Sourcing', icon: Search, fill: 'bg-st-blue', soft: 'bg-st-blue/10', ink: 'text-st-blue-deep', text: 'Focused search across portals, networks, referrals and direct sourcing for candidates who match your requirements.',
    on: { icon: 'group-hover:bg-white/20 group-hover:text-white', num: 'group-hover:text-white/30', h: 'group-hover:text-white', p: 'group-hover:text-white/90' } },
  { title: 'Professional Screening', icon: ShieldCheck, fill: 'bg-st-coral', soft: 'bg-st-coral/10', ink: 'text-st-coral-deep', text: 'Every profile is evaluated on experience, skills and suitability before it reaches you.',
    on: { icon: 'group-hover:bg-white/20 group-hover:text-white', num: 'group-hover:text-white/30', h: 'group-hover:text-white', p: 'group-hover:text-white/90' } },
  { title: 'Dedicated Recruitment Support', icon: Headset, fill: 'bg-st-teal', soft: 'bg-st-teal/10', ink: 'text-st-teal-deep', text: 'A committed team coordinates interviews and follow-ups through to joining.',
    on: { icon: 'group-hover:bg-white/35 group-hover:text-st-night', num: 'group-hover:text-st-night/25', h: 'group-hover:text-st-night', p: 'group-hover:text-st-night/85' } },
]

const PROMISES = [
  { icon: Gem, title: 'Quality', text: 'The right fit for every role', fill: 'bg-st-blue-deep text-white' },
  { icon: Zap, title: 'Efficiency', text: 'Flexible, cost-effective solutions', fill: 'bg-st-orange text-st-night' },
  { icon: Timer, title: 'Timely Delivery', text: 'Focused on agreed hiring timelines', fill: 'bg-st-coral-deep text-white' },
]

const UNDERSTAND = [
  { text: 'Organizational culture', icon: Building2 },
  { text: 'Hiring expectations', icon: ClipboardList },
  { text: 'Role specifications', icon: FileText },
  { text: 'Business priorities', icon: Briefcase },
  { text: 'Long-term relationship', icon: Handshake },
]

const PIPELINE = [
  { text: 'Understand requirements', icon: ClipboardList, c: 'bg-st-orange text-st-night' },
  { text: 'Candidate sourcing', icon: UserSearch, c: 'bg-st-coral-deep text-white' },
  { text: 'Screening', icon: ListChecks, c: 'bg-st-blue-deep text-white' },
  { text: 'Interview coordination', icon: CalendarCheck, c: 'bg-st-teal-deep text-white' },
  { text: 'Joining follow-ups', icon: UserCheck, c: 'bg-st-ink text-white' },
]

export default function About() {
  return (
    <section id="about" className="relative bg-white pt-20 lg:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="About Source Trace Consulting" title="Building Teams, Empowering Businesses" />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal from-left relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-gradient-to-br from-st-orange to-st-coral" />
            <SmartImg src={IMAGES.about} alt="Source Trace recruitment team at work" className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-white px-6 py-4 shadow-xl sm:-right-6">
              <div className="font-script text-2xl text-st-rose">Established 2022</div>
              <div className="text-xs font-medium text-slate-500">Recruitment across India</div>
            </div>
          </div>

          <div className="reveal from-right space-y-5 text-slate-600">
            <p className="text-lg font-medium text-st-ink">
              Source Trace Consulting is a recruitment and talent acquisition firm established in 2022, committed to
              helping organizations identify, attract and hire the right talent.
            </p>
            <p>
              We provide customized recruitment solutions to businesses across diverse industries, supporting their
              workforce requirements with a focus on quality, efficiency and timely delivery. We specialize in
              Healthcare, IT, Corporate, Sales and Non-IT Recruitment, catering to junior, mid-level and senior-level
              positions across India.
            </p>
            <p>
              Recruitment is not just a service for us; it is our core business and passion. We believe in building
              long-term relationships with clients by delivering dependable hiring support and creating meaningful
              career opportunities for candidates.
            </p>
            <p className="font-display text-lg font-semibold text-st-ink">Our commitment is simple: <span className="font-script text-2xl font-bold text-st-teal-deep">{COMMITMENT}</span></p>
            <div className="stagger flex flex-wrap gap-2 pt-2">
              {INDUSTRIES.map((i) => (
                <span key={i} className="rounded-full border border-st-teal/30 bg-st-teal/5 px-3 py-1 text-xs font-medium text-st-ink">{i}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-14">
          <div className="reveal from-left">
            <span className="font-script text-2xl text-st-coral-deep">How we make it work</span>
            <h3 className="mt-1 text-3xl font-bold text-st-ink sm:text-4xl">Our Approach</h3>
            <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
            <p className="mt-5 text-slate-600">
              We connect organizations with candidates who match their specific job requirements and business
              objectives, combining four strengths in every search.
            </p>
          </div>

          <div className="stagger grid gap-4 sm:grid-cols-2">
            {APPROACH.map(({ title, text, icon: Icon, fill, soft, ink, on }, n) => (
              <div key={title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-1 hover:border-transparent hover:shadow-2xl">
                <span aria-hidden className={`absolute -right-10 -top-10 h-28 w-28 rounded-full ${fill} scale-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[9]`} />
                <div className="relative flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${soft} ${ink} transition duration-500 ${on.icon}`}>
                    <Icon size={22} />
                  </span>
                  <span className={`font-display text-4xl font-extrabold text-slate-200 transition duration-500 ${on.num}`}>0{n + 1}</span>
                </div>
                <h4 className={`relative mt-5 text-xl font-bold text-st-ink transition duration-500 ${on.h}`}>{title}</h4>
                <p className={`relative mt-2 text-sm leading-relaxed text-slate-600 transition duration-500 ${on.p}`}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="reveal relative mt-20 overflow-hidden rounded-[2rem] bg-st-ink px-6 py-14 sm:px-10 lg:mt-28 lg:px-14 lg:py-16">
          <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-st-teal/25 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-st-coral/20 blur-3xl" />
          <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:22px_22px]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="font-script text-2xl text-st-orange">Our purpose</span>
            <h3 className="mt-1 text-3xl font-bold text-white sm:text-4xl">Our Mission & Vision</h3>
            <div className="brand-bar mx-auto mt-4 h-1 w-24 rounded-full" />
          </div>

          <div className="stagger relative mt-12 grid gap-5 md:grid-cols-2">
            {MV.map(({ key, label, icon: Icon, fill, bar, text }) => (
              <article key={key}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[.06] p-7 backdrop-blur transition duration-500 hover:-translate-y-2 hover:bg-white/[.1] sm:p-9">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl ${fill} shadow-lg transition duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  <Icon size={26} />
                </span>
                <h4 className="mt-6 font-sans text-xs font-bold uppercase tracking-[.2em] text-white/60">{label}</h4>
                <p className="mt-3 font-display text-lg font-medium leading-relaxed text-white sm:text-xl">“{text}”</p>
                <span aria-hidden className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 ${bar} transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100`} />
              </article>
            ))}
          </div>
        </div>

        {/* How we work */}
        <div className="mt-20 lg:mt-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div className="reveal from-left">
              <span className="font-script text-2xl text-st-coral-deep">How we work</span>
              <h3 className="mt-1 text-3xl font-bold text-st-ink sm:text-4xl">Working Closely With Our Clients</h3>
              <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
            </div>
            <div className="reveal from-right lg:pb-1">
              <p className="text-slate-600">
                From individual niche requirements to large-scale and bulk hiring projects, we offer flexible and
                cost-effective recruitment solutions tailored to each client’s needs.
              </p>
              <a href="#services" className="group mt-3 inline-flex items-center gap-2 font-semibold text-st-blue-deep">
                Explore our services <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="reveal from-left relative overflow-hidden rounded-[2rem] bg-st-ink p-7 text-white sm:p-9">
              <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-st-teal/25 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-st-orange text-st-night"><Handshake size={20} /></span>
                <div>
                  <h4 className="text-xl font-bold">We Understand You First</h4>
                  <p className="text-sm text-white/60">Before a single profile is shared</p>
                </div>
              </div>
              <ul className="stagger relative mt-7 divide-y divide-white/10">
                {UNDERSTAND.map(({ text, icon: Icon }) => (
                  <li key={text} className="group flex items-center gap-4 py-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-st-orange transition group-hover:bg-st-orange group-hover:text-st-night">
                      <Icon size={17} />
                    </span>
                    <span className="text-[15px] text-white/85 transition group-hover:text-white">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal from-right relative overflow-hidden rounded-[2rem] bg-st-cream p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-st-teal-deep text-white"><Workflow size={20} /></span>
                <div>
                  <h4 className="text-xl font-bold text-st-ink">End-to-End Recruitment</h4>
                  <p className="text-sm text-slate-500">From requirement to joining</p>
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
                Candidates are evaluated on experience, skills, suitability and your expectations before they move forward.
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
