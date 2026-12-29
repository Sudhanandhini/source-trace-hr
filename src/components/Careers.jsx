import { UserPlus, FileSearch, MessagesSquare, PartyPopper } from 'lucide-react'
import { SectionTitle } from './ui'
import EnquiryForm from './EnquiryForm'

const STEPS = [
  { icon: UserPlus, title: 'Share your profile', text: 'Send us your details and resume.', c: 'bg-st-orange text-st-night!' },
  { icon: FileSearch, title: 'Screening', text: 'We match you against open requirements.', c: 'bg-st-blue-deep' },
  { icon: MessagesSquare, title: 'Interviews', text: 'We prepare you and line up interviews.', c: 'bg-st-coral-deep' },
  { icon: PartyPopper, title: 'Get placed', text: 'Join a company that fits you.', c: 'bg-st-teal-deep' },
]

export default function Careers({ initial }) {
  return (
    <section id="submit-resume" className="relative overflow-hidden bg-st-ink py-20 lg:py-28">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-st-teal/20 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-st-coral/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle light eyebrow="For job seekers" title="Submit Your Resume"
          sub="Freshers, experienced professionals or leaders — register with us and we’ll match you with the right opportunity." />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <ol className="stagger relative space-y-8 lg:self-center">
          <span aria-hidden className="timeline-line absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-st-orange via-st-coral to-st-teal" />
          {STEPS.map(({ icon: Icon, title, text, c }, n) => (
            <li key={title} className="relative flex gap-5">
              <span className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-xl ${c} text-white shadow-lg ring-4 ring-st-ink`}><Icon size={22} /></span>
              <div className="pt-1">
                <span className="text-xs font-bold uppercase tracking-widest text-st-orange">Step 0{n + 1}</span>
                <h4 className="mt-0.5 text-lg font-bold text-white">{title}</h4>
                <p className="mt-1 text-sm text-white/70">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="reveal from-right rounded-3xl bg-white p-6 shadow-2xl sm:p-10">
          <EnquiryForm kind="resume" initial={initial} />
        </div>
        </div>
      </div>
    </section>
  )
}
