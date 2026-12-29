import { ArrowRight, Layers, Network, ShieldCheck, Shuffle } from 'lucide-react'
import { IMAGES, WHY, COMMITMENT, to } from '../data'
import IndustryShowcase from '../components/IndustryShowcase'
import { SmartImg } from '../components/ui'
import Hero from '../components/Hero'
import Pathways from '../components/Pathways'
import ServiceTabs from '../components/ServiceTabs'
import Button from '../components/Button'
import ClosingCta from '../components/ClosingCta'

const REASONS = [
  { ...WHY[0], icon: Layers, tone: 'bg-st-blue-deep text-white' },
  { ...WHY[3], icon: Network, tone: 'bg-st-orange text-st-night' },
  { ...WHY[4], icon: ShieldCheck, tone: 'bg-st-teal-deep text-white' },
  { ...WHY[6], icon: Shuffle, tone: 'bg-st-coral-deep text-white' },
]

const MoreLink = ({ href, children }) => (
  <a href={href} className="group inline-flex items-center gap-2 font-semibold text-st-blue-deep hover:underline">
    {children} <ArrowRight size={16} className="transition group-hover:translate-x-1" />
  </a>
)

export default function Home() {
  return (
    <>
      <Hero />

      <Pathways />

      <ServiceTabs />

      {/* About */}
      <section className="bg-st-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <SmartImg src={IMAGES.about} alt="Recruitment consultant working with a client" className="reveal from-left aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl" />
          <div className="reveal from-right">
            <h2 className="text-3xl font-bold text-st-ink sm:text-4xl">Building Teams, Empowering Businesses</h2>
            <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
            <p className="mt-6 text-slate-600">
              Source Trace Consulting is a recruitment and talent acquisition firm established in 2022. We work closely with
              our clients to understand their culture, hiring expectations and business priorities, then find people who match.
            </p>
            <p className="mt-4 font-script text-2xl font-bold text-st-teal-deep">{COMMITMENT}</p>
            <div className="mt-5"><MoreLink href={to('about')}>More about us</MoreLink></div>
          </div>
        </div>
      </section>

      <IndustryShowcase />

      {/* Why us */}
      <section className="bg-st-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="reveal from-left relative flex min-h-[420px] items-end overflow-hidden rounded-[2rem] bg-st-ink text-white">
            <SmartImg src={IMAGES.handshake} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-st-night via-st-night/80 to-st-night/10" />
            <div className="relative p-7 sm:p-9">
              <h2 className="text-3xl font-bold sm:text-4xl">Your Recruitment Partner for Every Hiring Need</h2>
              <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
              <div className="mt-7"><Button href={to('why-us')} kind="orange" arrow>Why companies choose us</Button></div>
            </div>
          </div>
          <ul className="stagger grid gap-5 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, tone, title, text }) => (
              <li key={title} className={`group flex flex-col rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${tone}`}>
                <Icon size={38} strokeWidth={1.75} aria-hidden className="transition duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                <h3 className="mt-8 text-xl font-bold lg:mt-auto lg:pt-10">{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
