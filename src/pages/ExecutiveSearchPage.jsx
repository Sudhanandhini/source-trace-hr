import { Crown, Gem, Users } from 'lucide-react'
import { IMAGES, to } from '../data'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import EnquirySection from '../components/EnquirySection'

const LEVELS = [
  { icon: Crown, title: 'Leadership', text: 'Executives and business heads who set direction.' },
  { icon: Users, title: 'Senior and middle management', text: 'Function heads and managers who run teams and deliver results.' },
  { icon: Gem, title: 'Niche and critical positions', text: 'Specialized roles where the right people are rarely looking.' },
]

const METHOD = [
  { title: 'Consult', text: 'We learn your organization, its culture, business goals and the job requirements.' },
  { title: 'Profile', text: 'Together we define the ideal candidate’s profile.' },
  { title: 'Source', text: 'We choose the best strategy: headhunting, referrals, advertising or company mapping.' },
  { title: 'Screen', text: 'We contact and assess those who best match the specification, with tests where useful.' },
  { title: 'Shortlist', text: 'You receive qualified candidates with brief profiles and our recommendations.' },
  { title: 'Interview', text: 'We schedule mutually convenient meetings between you and each candidate.' },
  { title: 'Offer', text: 'We help structure a competitive, equitable agreement and run reference checks.' },
  { title: 'Integrate', text: 'We stay in touch with you and the candidate after joining.' },
]

const NEXT = [
  { title: 'Initial discussion', text: 'We talk through the position and the context behind it.' },
  { title: 'Agreed search plan', text: 'Candidate profile, sourcing approach and timelines.' },
  { title: 'Shortlist', text: 'Screened candidates, with our recommendations.' },
]

export default function ExecutiveSearchPage() {
  return (
    <>
      <PageHero crumb="Executive Search" title="Find the Leaders Who Move Your Business Forward" image={IMAGES.boardroom} imageAlt="Leadership team meeting in a boardroom"
        sub="Targeted search and headhunting for senior management, leadership and critical positions across India.">
        <Button href="#enquiry" arrow>Start a Search</Button>
        <Button href={to('careers', '#submit-resume')} kind="outline">I’m a Senior Professional</Button>
      </PageHero>

      <section className="bg-white pt-16 lg:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="reveal text-3xl font-bold text-st-ink sm:text-4xl">Positions We Search For</h2>
          <ul className="stagger mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {LEVELS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t-2 border-st-ink/15 pt-6">
                <Icon size={28} className="text-st-coral-deep" />
                <h3 className="mt-4 text-xl font-bold text-st-ink">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white pt-16 lg:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-[2rem] bg-st-cream p-6 sm:p-10 lg:p-14">
            <h2 className="reveal text-3xl font-bold text-st-ink sm:text-4xl">Our Search Methodology</h2>
            <ol className="stagger mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {METHOD.map(({ title, text }, n) => (
                <li key={title}>
                  <span className="font-display text-3xl font-extrabold text-st-teal-deep">{n + 1}</span>
                  <h3 className="mt-2 text-lg font-bold text-st-ink">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <EnquirySection kind="executive" title="What happens next" steps={NEXT} />
    </>
  )
}
