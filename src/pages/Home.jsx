import { Layers, Network, ShieldCheck, Shuffle } from 'lucide-react'
import { IMAGES, WHY, to } from '../data'
import IndustryShowcase from '../components/IndustryShowcase'
import { SmartImg } from '../components/ui'
import Hero from '../components/Hero'
import WhoWeAre from '../components/WhoWeAre'
import Pathways from '../components/Pathways'
import ServiceTabs from '../components/ServiceTabs'
import SolutionsWheel from '../components/SolutionsWheel'
import Button from '../components/Button'
import ClosingCta from '../components/ClosingCta'

const REASONS = [
  { ...WHY[0], icon: Layers, tone: 'bg-st-blue text-white' },
  { ...WHY[3], icon: Network, tone: 'bg-st-orange text-st-night' },
  { ...WHY[4], icon: ShieldCheck, tone: 'bg-st-teal-deep text-white' },
  { ...WHY[6], icon: Shuffle, tone: 'bg-st-coral-deep text-white' },
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="overflow-x-clip bg-white pt-16 lg:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <WhoWeAre>
            <div className="pt-2"><Button href={to('about')} arrow>More about us</Button></div>
          </WhoWeAre>
        </div>
      </section>

      {/* <Pathways /> */}

      <ServiceTabs />

      <IndustryShowcase />

      <SolutionsWheel />

      {/* Why us */}
      <section className="on-dark relative overflow-hidden bg-st-night py-16 lg:py-24">
        <div aria-hidden className="ind-drift absolute -left-40 -top-24 h-[28rem] w-[28rem] rounded-full bg-st-blue/35 blur-3xl" />
        <div aria-hidden className="ind-drift absolute -bottom-40 -right-32 h-[30rem] w-[30rem] rounded-full bg-st-teal/30 blur-3xl [animation-delay:-7s]" />
        <div className="relative mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="reveal from-left relative flex min-h-[420px] items-end overflow-hidden rounded-[2rem] bg-st-ink text-white ring-1 ring-white/20">
            <SmartImg src={IMAGES.handshake} alt="" className="path-pan absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-st-night via-st-night/80 to-st-night/10" />
            <div className="relative p-6 sm:p-9">
              <h2 className="text-3xl font-bold sm:text-4xl">Your Recruitment Partner for Every Hiring Need</h2>
              <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
              <div className="mt-7"><Button href={to('why-us')} kind="orange" arrow>Why companies choose us</Button></div>
            </div>
          </div>
          <ul className="stagger grid gap-5 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, tone, title, text }, n) => (
              <li key={title} className={`group relative flex flex-col overflow-hidden rounded-[2rem] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40 sm:p-8 ${tone}`}>
                <Icon size={170} strokeWidth={1} aria-hidden className="why-ghost pointer-events-none absolute -right-9 -top-9 opacity-15" style={{ animationDelay: `${n * -2}s` }} />
                <Icon size={38} strokeWidth={1.75} aria-hidden style={{ '--draw-delay': `${n * 0.6}s` }} className="why-draw relative transition duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                <h3 className="relative mt-8 text-xl font-bold lg:mt-auto lg:pt-10">{title}</h3>
                <p className="relative mt-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
