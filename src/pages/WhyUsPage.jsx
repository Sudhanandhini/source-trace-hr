import { Check } from 'lucide-react'
import { IMAGES, to } from '../data'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhyUs from '../components/WhyUs'
import ClosingCta from '../components/ClosingCta'

const STRENGTHS = [
  'Dedicated, experienced teams with domain expertise across industries',
  'Ability to deliver across executive levels',
  'A database of pre-screened candidate profiles',
  'Quick turnaround with an efficient reporting system',
  'Ability to execute turnkey projects',
  'Dedicated tele-callers',
]
const SOURCES = ['Job portals', 'Headhunting', 'LinkedIn networks', 'Press advertisements', 'Our own database', 'Educational institutions', 'Direct candidate applications', 'References']

export default function WhyUsPage() {
  return (
    <>
      <PageHero crumb="Why Us" title="Your Recruitment Partner for Every Hiring Need" image={IMAGES.highFive} imageAlt="Two colleagues celebrating at a desk"
        sub="Multi-industry expertise, recruitment strategies built around your requirements, and one team that stays with you from first brief to joining day.">
        <Button href={to('hire-talent')} arrow>Hire Talent</Button>
        <Button href={to('partner-with-us')} kind="outline">Partner With Us</Button>
      </PageHero>
      <WhyUs />
      <section className="bg-white pt-16 lg:pt-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <h2 className="text-3xl font-bold text-st-ink sm:text-4xl">Our Core Strengths</h2>
            <ul className="mt-7 divide-y divide-slate-200">
              {STRENGTHS.map((s) => (
                <li key={s} className="flex gap-3 py-3.5 text-slate-700"><Check size={20} className="mt-0.5 shrink-0 text-st-teal-deep" /> {s}</li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-[2rem] bg-st-cream p-7 sm:p-10">
            <h2 className="text-3xl font-bold text-st-ink sm:text-4xl">Where We Find Talent</h2>
            <p className="mt-4 text-slate-600">Our data bank of job seekers spans marketing, insurance, retail, banking, administration, HR, engineering, IT, operations and more.</p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {SOURCES.map((s) => <li key={s} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-st-ink ring-1 ring-st-ink/10">{s}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  )
}
