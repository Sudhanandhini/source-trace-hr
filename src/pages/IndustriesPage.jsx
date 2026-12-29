import { MapPin, Globe } from 'lucide-react'
import { IMAGES, CITIES, to } from '../data'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import Industries from '../components/Industries'
import ClosingCta from '../components/ClosingCta'

export default function IndustriesPage() {
  return (
    <>
      <PageHero crumb="Industries" title="Industry-Focused Hiring Expertise" image={IMAGES.factory} imageAlt="Engineer working on a production line"
        sub="Recruitment support across diverse sectors, for junior, mid-level and senior-level positions across India.">
        <Button href={to('hire-talent')} arrow>Hire Talent</Button>
      </PageHero>
      <Industries />

      <section className="bg-white pt-16 lg:pt-24">
        <div className="reveal mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold text-st-ink sm:text-4xl">Where We Hire</h2>
            <p className="mt-4 max-w-xl text-slate-600">We serve clients and candidates in major cities and other locations across India.</p>
            <ul className="mt-7 flex flex-wrap gap-3">
              {CITIES.map((c) => (
                <li key={c} className="inline-flex items-center gap-2 rounded-full bg-st-cream px-5 py-2.5 font-semibold text-st-ink"><MapPin size={16} className="text-st-coral" /> {c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-st-cream p-7 sm:p-9">
            <Globe size={30} className="text-st-teal-deep" />
            <h3 className="mt-4 text-xl font-bold text-st-ink">Hiring in India from abroad?</h3>
            <p className="mt-2 text-slate-600">We also support international organizations with their India-based hiring requirements.</p>
            <a href={to('partner-with-us')} className="mt-4 inline-block font-semibold text-st-blue-deep underline underline-offset-4">Partner with us</a>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  )
}
