import { useState } from 'react'
import { ArrowRight, Building2, Crown, Handshake, Briefcase, FileUp } from 'lucide-react'
import { IMAGES, to } from '../data'
import { SmartImg, reducedMotion } from './ui'
import Button from './Button'

const EMPLOYERS = [
  { icon: Building2, title: 'Hire Talent', text: 'Submit a hiring requirement, from one role to a bulk project.', href: to('hire-talent'), image: IMAGES.team },
  { icon: Crown, title: 'Executive Search', text: 'Senior management, leadership and critical positions.', href: to('executive-search'), image: IMAGES.executive },
  { icon: Handshake, title: 'Partner With Us', text: 'Vendor empanelment and staffing partnerships.', href: to('partner-with-us'), image: IMAGES.meeting },
]

const ROTATE_MS = 4500

/* Home page signpost: employers first (expanding panels), candidates second (band below).
   On desktop the panels take turns opening until the visitor points at or tabs to one.
   On phones and tablets they are stacked and always fully open. */
export default function Pathways() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(() => !reducedMotion())
  const pick = (n) => { setAuto(false); setActive(n) }

  return (
    <section className="overflow-hidden bg-white pt-16 lg:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="reveal text-3xl font-bold text-st-ink sm:text-4xl">For employers</h2>

        <ul className="stagger mt-7 flex flex-col gap-4 lg:h-[440px] lg:flex-row">
          {EMPLOYERS.map(({ icon: Icon, title, text, href, image }, n) => {
            const on = n === active
            return (
              <li key={title} className={`path-panel min-w-0 lg:basis-0 ${on ? 'lg:grow-[2.3]' : 'lg:grow'}`}>
                <a href={href} onMouseEnter={() => pick(n)} onFocus={() => pick(n)}
                  className="group relative flex h-64 items-end overflow-hidden rounded-[2rem] bg-st-ink text-white lg:h-full">
                  <SmartImg src={image} alt="" className={`absolute inset-0 h-full w-full object-cover object-[50%_20%] transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] ${on ? 'lg:scale-100' : 'lg:scale-115'}`} />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-st-night via-st-night/65 to-st-night/10" />
                  <span aria-hidden className={`absolute inset-0 bg-st-ink/55 opacity-0 transition-opacity duration-700 ${on ? '' : 'lg:opacity-100'}`} />

                  <div className="relative w-full p-6 sm:p-8 lg:px-5 xl:px-8">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-st-orange text-st-night transition duration-500 ${on ? 'lg:-rotate-6 lg:scale-110' : ''}`}><Icon size={26} /></span>
                    <div className="mt-5 flex items-center gap-3">
                      <h3 className="whitespace-nowrap text-xl font-bold sm:text-2xl lg:text-lg xl:text-xl">{title}</h3>
                      <ArrowRight size={22} aria-hidden className={`shrink-0 text-st-orange transition duration-300 group-hover:translate-x-1.5 ${on ? "" : "lg:hidden"}`} />
                    </div>
                    <div className={`grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${on ? '' : 'lg:grid-rows-[0fr] lg:opacity-0'}`}>
                      <div className="overflow-hidden">
                        <p className="max-w-md pt-2 text-white/85 lg:w-96">{text}</p>
                      </div>
                    </div>
                  </div>

                  {on && auto && (
                    <span aria-hidden onAnimationEnd={() => setActive((n + 1) % EMPLOYERS.length)}
                      className="ind-progress absolute inset-x-0 bottom-0 hidden h-1 origin-left bg-st-orange lg:block"
                      style={{ animationDuration: `${ROTATE_MS}ms` }} />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Candidates */}
        <div className="reveal mt-4 grid items-center overflow-hidden rounded-[2rem] bg-st-cream md:grid-cols-[minmax(0,3fr)_minmax(0,7fr)]">
          <div className="relative h-48 overflow-hidden md:h-full md:min-h-56">
            <SmartImg src={IMAGES.professional} alt="" className="path-pan absolute inset-0 h-full w-full object-cover object-[80%_30%]" />
          </div>
          <div className="flex flex-col gap-6 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-st-ink sm:text-3xl">For candidates</h2>
              <p className="mt-2 max-w-xs text-slate-600">Freshers, experienced professionals and leaders are all welcome.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:shrink-0 lg:flex-col">
              <Button href={to('careers', '#openings')}><Briefcase size={18} /> Current Job Openings</Button>
              <Button href={to('careers', '#submit-resume')} kind="outline"><FileUp size={18} /> Submit Your Resume</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
