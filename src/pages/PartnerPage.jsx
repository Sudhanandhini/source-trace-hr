import { IMAGES } from '../data'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import EnquirySection from '../components/EnquirySection'

const WAYS = [
  { title: 'Vendor empanelment', text: 'Add us to your approved recruitment vendors for ongoing mandates across functions and levels.' },
  { title: 'Permanent staffing partner', text: 'A dedicated team recruiting for junior, mid-level and senior positions as you grow.' },
  { title: 'Bulk and turnkey projects', text: 'Scalable recruitment support for new branches, launches and high-volume manpower needs.' },
  { title: 'India hiring for international companies', text: 'Local sourcing, screening and coordination for your India-based roles.' },
]
const NEXT = [
  { title: 'Introductory discussion', text: 'Your hiring needs, locations and vendor process.' },
  { title: 'Empanelment', text: 'We complete your registration and agree terms.' },
  { title: 'First mandates', text: 'Share open positions and we begin sourcing.' },
]

export default function PartnerPage() {
  return (
    <>
      <PageHero crumb="Partner With Us" title="A Recruitment Partner You Can Rely On" image={IMAGES.handshake} imageAlt="Two people shaking hands"
        sub="Looking for a recruitment vendor or staffing partner? We build long-term relationships with companies, hospitals and startups across India.">
        <Button href="#enquiry" arrow>Discuss a Partnership</Button>
      </PageHero>
      <section className="bg-white pt-16 lg:pt-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <h2 className="reveal text-3xl font-bold text-st-ink sm:text-4xl">Ways to Work Together</h2>
          <dl className="stagger grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {WAYS.map((w) => (
              <div key={w.title} className="border-t-2 border-st-teal pt-5">
                <dt className="font-display text-lg font-bold text-st-ink">{w.title}</dt>
                <dd className="mt-2 text-slate-600">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <EnquirySection kind="partner" title="What happens next" steps={NEXT} />
    </>
  )
}
