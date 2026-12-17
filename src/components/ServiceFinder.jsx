import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, Wand2 } from 'lucide-react'
import { SERVICES } from '../data'
import { SectionTitle } from './ui'

// Each answer adds points to service keys; the highest score wins.
const QUESTIONS = [
  {
    q: 'What do you need help with?',
    a: [
      { label: 'Filling specific open roles', score: { it: 2, perm: 2 } },
      { label: 'Running our whole hiring process', score: { rpo: 3 } },
      { label: 'Managing HR operations & compliance', score: { hr: 3 } },
      { label: 'Upskilling our team / recruiters', score: { train: 3 } },
    ],
  },
  {
    q: 'How many people are you hiring?',
    a: [
      { label: '1 – 5 positions', score: { perm: 2, it: 1 } },
      { label: '5 – 25 positions', score: { it: 2, perm: 1, rpo: 1 } },
      { label: '25+ / scaling a new team or site', score: { rpo: 3 } },
      { label: 'Not hiring right now', score: { hr: 2, train: 2 } },
    ],
  },
  {
    q: 'Which kind of roles?',
    a: [
      { label: 'IT / technology', score: { it: 3 } },
      { label: 'Banking, Retail, Insurance, Pharma…', score: { it: 2, perm: 1 } },
      { label: 'Leadership & senior management', score: { perm: 3 } },
      { label: 'A mix across levels', score: { rpo: 2, perm: 1 } },
    ],
  },
]

export default function ServiceFinder({ onPick }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const done = step >= QUESTIONS.length

  const choose = (n) => {
    const next = [...answers.slice(0, step), n]
    setAnswers(next)
    setTimeout(() => setStep(step + 1), 180)
  }
  const reset = () => { setAnswers([]); setStep(0) }

  let result = null
  if (done) {
    const totals = {}
    answers.forEach((ai, qi) => Object.entries(QUESTIONS[qi].a[ai].score).forEach(([k, v]) => (totals[k] = (totals[k] || 0) + v)))
    const best = Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0]
    result = SERVICES.findIndex((s) => s.key === best)
  }
  const s = result != null ? SERVICES[result] : null

  return (
    <section id="finder" className="bg-st-cream py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle eyebrow="Not sure where to start?" title="Find the right service in 3 clicks" />

        <div className="reveal overflow-hidden rounded-3xl bg-white shadow-xl shadow-st-ink/5 ring-1 ring-st-orange/20">
          <div className="h-1.5 bg-st-cream">
            <div className="h-full bg-gradient-to-r from-st-orange via-st-coral to-st-teal transition-all duration-500"
              style={{ width: `${(Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100}%` }} />
          </div>

          <div className="p-6 sm:p-10">
            {!done ? (
              <div key={step} className="animate-fadein">
                <div className="flex items-center justify-between text-sm font-semibold text-st-coral-deep">
                  <span>Question {step + 1} of {QUESTIONS.length}</span>
                  {step > 0 && (
                    <button onClick={() => setStep(step - 1)} className="flex items-center gap-1 text-st-ink/60 hover:text-st-ink">
                      <ArrowLeft size={14} /> Back
                    </button>
                  )}
                </div>
                <h3 className="mt-3 text-2xl font-bold text-st-ink">{QUESTIONS[step].q}</h3>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {QUESTIONS[step].a.map((a, n) => (
                    <button key={a.label} onClick={() => choose(n)}
                      className={`group flex items-center justify-between rounded-2xl border-2 bg-st-cream/70 px-5 py-4 text-left font-medium transition hover:-translate-y-0.5 hover:border-st-teal hover:shadow-lg ${answers[step] === n ? 'border-st-teal bg-white text-st-teal-deep' : 'border-transparent text-st-ink'}`}>
                      {a.label}
                      <ArrowRight size={18} className="shrink-0 text-st-teal-deep opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="animate-fadein text-center">
                <span className="mx-auto grid h-16 w-16 animate-[pop_.7s_var(--ease-spring)_both] place-items-center rounded-full bg-st-orange text-st-night shadow-lg"><Wand2 size={28} /></span>
                <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-st-coral-deep">We recommend</p>
                <h3 className="mt-2 text-3xl font-bold text-st-ink">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-lg text-slate-600">{s.text.split('. ')[0]}.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button onClick={() => onPick(result)}
                    className="shine inline-flex items-center gap-2 rounded-full bg-st-teal-deep px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
                    See this service <ArrowRight size={18} />
                  </button>
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-st-coral-deep px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
                    Talk to us
                  </a>
                  <button onClick={reset} className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-st-ink hover:bg-st-cream">
                    <RotateCcw size={16} /> Start over
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
