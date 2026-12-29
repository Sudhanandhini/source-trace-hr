import { useState } from 'react'
import { MapPin, Clock, Briefcase, Search } from 'lucide-react'
import { IMAGES, INDUSTRIES } from '../data'
import { JOBS } from '../jobs'
import { inputCls } from '../components/ui'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import Careers from '../components/Careers'
import ClosingCta from '../components/ClosingCta'

function Openings({ onApply }) {
  const [q, setQ] = useState('')
  const [industry, setIndustry] = useState('')
  const term = q.trim().toLowerCase()
  const shown = JOBS.filter((j) => (!industry || j.industry === industry)
    && [j.title, j.location, j.text].join(' ').toLowerCase().includes(term))

  return (
    <section id="openings" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-st-ink sm:text-4xl">Current Job Openings</h2>

        {JOBS.length === 0 ? (
          <div className="mt-8 rounded-[2rem] bg-st-cream p-7 sm:p-10">
            <h3 className="text-xl font-bold text-st-ink">No openings are listed right now</h3>
            <p className="mb-6 mt-2 max-w-xl text-slate-600">Send us your resume and we’ll contact you when a role matches your experience.</p>
            <Button href="#submit-resume" arrow>Submit Your Resume</Button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_240px]">
              <label className="relative block">
                <span className="sr-only">Search by role or location</span>
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type="search" className={`${inputCls} pl-11!`} placeholder="Search by role or location" value={q} onChange={(e) => setQ(e.target.value)} />
              </label>
              <label>
                <span className="sr-only">Industry</span>
                <select className={inputCls} value={industry} onChange={(e) => setIndustry(e.target.value)}>
                  <option value="">All industries</option>
                  {INDUSTRIES.filter((i) => JOBS.some((j) => j.industry === i)).map((i) => <option key={i}>{i}</option>)}
                </select>
              </label>
            </div>
            <p role="status" className="mt-4 text-sm text-slate-600">
              {shown.length ? `${shown.length} ${shown.length === 1 ? 'opening' : 'openings'}` : 'No openings match your search. Try another role or location, or submit your resume below.'}
            </p>
            <ul className="mt-4 space-y-4">
              {shown.map((j) => (
                <li key={j.id} className="flex flex-col gap-5 rounded-2xl border border-slate-200 p-6 sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-st-ink">{j.title}</h3>
                    <p className="mt-1 text-slate-600">{j.text}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-medium text-slate-600">
                      <li className="flex items-center gap-1.5"><MapPin size={15} /> {j.location}</li>
                      <li className="flex items-center gap-1.5"><Briefcase size={15} /> {j.industry}, {j.type}</li>
                      <li className="flex items-center gap-1.5"><Clock size={15} /> {j.experience}</li>
                    </ul>
                  </div>
                  <a href="#submit-resume" onClick={() => onApply(j)} aria-label={`Apply for ${j.title}`}
                    className="shrink-0 rounded-full bg-st-ink px-6 py-3 text-center font-semibold text-white transition hover:bg-st-blue-deep">Apply</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}

export default function CareersPage() {
  const [applying, setApplying] = useState()
  return (
    <>
      <PageHero crumb="Careers" title="Your Next Career Move Starts Here" image={IMAGES.candidate} imageAlt="Smiling professional in a suit"
        sub="For freshers, experienced professionals and leaders. Browse openings or send us your resume and we’ll match you with the right opportunity.">
        <Button href="#openings" arrow>Current Openings</Button>
        <Button href="#submit-resume" kind="outline">Submit Your Resume</Button>
      </PageHero>
      <Openings onApply={(j) => setApplying({ role: j.title, industry: j.industry, location: j.location })} />
      <Careers initial={applying} />
      <ClosingCta audience="candidate" />
    </>
  )
}
