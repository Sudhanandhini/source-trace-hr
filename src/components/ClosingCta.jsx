import { Phone, UserRound } from 'lucide-react'
import { CONTACT, to } from '../data'
import Button from './Button'

const COPY = {
  employer: {
    title: 'Let’s Build Your Team Together',
    text: 'Tell us about a single niche role, a leadership search or a bulk hiring project. We’ll take it from requirement to joining.',
    buttons: (
      <>
        <Button href={to('hire-talent')} arrow>Hire Talent</Button>
        <Button href={to('partner-with-us')} kind="outline">Partner With Us</Button>
      </>
    ),
    other: { text: 'Looking for a job?', link: 'See openings and submit your resume', href: to('careers') },
  },
  candidate: {
    title: 'Let’s Find Your Next Role',
    text: `Have a question about an opening or your application? Talk to our recruitment team, ${CONTACT.hours}.`,
    buttons: (
      <>
        <Button href={CONTACT.phoneHref}><Phone size={18} /> Call {CONTACT.phone}</Button>
        <Button href={to('contact')} kind="outline">Contact Us</Button>
      </>
    ),
    other: { text: 'Hiring for your company?', link: 'Submit a hiring requirement', href: to('hire-talent') },
  },
}

// Mosaic of people and quarter circles in the logo colours. Quarter circles turn, people bob.
const TL = 'rounded-tl-full', TR = 'rounded-tr-full', BL = 'rounded-bl-full', BR = 'rounded-br-full'
const MOSAIC = [
  { c: 'bg-st-ink', s: TL }, { c: 'bg-st-coral text-white', person: true }, { c: 'bg-st-teal', s: BR }, { c: 'bg-white', s: TR },
  { c: 'bg-white text-st-ink', person: true }, { c: 'bg-st-blue', s: BL }, { c: 'bg-st-ink text-white', person: true }, { c: 'bg-st-coral', s: TL },
  { c: 'bg-st-teal', s: TR }, { c: 'bg-st-ink', s: BR }, { c: 'bg-st-orange', s: BL }, { c: 'bg-st-teal-deep text-white', person: true },
]

/* Call to action above the footer. `audience` is 'employer' (default) or 'candidate'. */
export default function ClosingCta({ audience = 'employer' }) {
  const { title, text, buttons, other } = COPY[audience]
  return (
    <section className="overflow-hidden bg-white px-4 py-16 sm:px-6 lg:py-24">
      <div className="reveal mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-st-sky text-st-night lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="self-center p-7 sm:p-12 lg:p-14">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">{buttons}</div>
          <p className="mt-8">
            {other.text}{' '}
            <a href={other.href} className="font-semibold underline underline-offset-4 hover:decoration-2">{other.link}</a>
          </p>
        </div>

        <div aria-hidden className="stagger grid grid-cols-6 content-center lg:mr-10 lg:w-[380px] lg:grid-cols-4 xl:mr-14 xl:w-[440px]">
          {MOSAIC.map(({ c, s, person }, n) => (
            <div key={n} className="aspect-square">
              <div style={{ animationDelay: `${n * -1.7}s` }}
                className={`grid h-full w-full place-items-center ${c} ${person ? 'mosaic-bob rounded-full' : `mosaic-turn ${s}`}`}>
                {person && <UserRound className="h-1/2 w-1/2" strokeWidth={1.75} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
