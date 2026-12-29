import { useEffect, useRef, useState } from 'react'
import { SOLUTIONS, to } from '../data'
import { SOL_ICONS } from './Services'
import { reducedMotion } from './ui'
import mark from '../assets/logo-mark.png'
import Button from './Button'

const COUNT = SOLUTIONS.length
const STEP = 360 / COUNT
const RADIUS = 39 // % of the wheel's width
const ROTATE_MS = 4000

const TONES = ['bg-st-orange text-st-night', 'bg-st-blue-deep text-white', 'bg-st-coral-deep text-white', 'bg-st-teal-deep text-white']

const position = (n) => {
  const a = ((n * STEP - 90) * Math.PI) / 180
  return { left: `${50 + RADIUS * Math.cos(a)}%`, top: `${50 + RADIUS * Math.sin(a)}%` }
}

/* Home page: the key recruitment solutions as a wheel around the logo mark.
   Solutions take turns while the section is on screen, until the visitor picks one.
   Phones and tablets get a plain list with every description visible. */
export default function SolutionsWheel() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [angle, setAngle] = useState(0) // keeps growing or shrinking so the pointer takes the short way round
  const [auto, setAuto] = useState(() => !reducedMotion())
  const [visible, setVisible] = useState(false)

  const show = (n) => {
    if (n === active) return
    let d = n - active
    if (d > COUNT / 2) d -= COUNT
    if (d < -COUNT / 2) d += COUNT
    setAngle(angle + d * STEP)
    setActive(n)
  }
  const pick = (n) => { setAuto(false); show(n) }

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || !visible) return
    const t = setTimeout(() => show((active + 1) % COUNT), ROTATE_MS)
    return () => clearTimeout(t)
  }, [auto, visible, active])

  const s = SOLUTIONS[active]

  return (
    <section ref={ref} className="overflow-hidden bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="reveal from-left">
          <h2 className="text-3xl font-bold text-st-ink sm:text-4xl xl:text-5xl">Our Key Recruitment Solutions</h2>
          <div className="brand-bar mt-5 h-1 w-24 origin-left rounded-full" />

          {/* Desktop: the selected solution */}
          <div className="mt-9 hidden min-h-52 lg:block">
            <div key={active} className="animate-fadein">
              <h3 className="text-2xl font-bold text-st-coral-deep">{s.title}</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-slate-600">{s.text}</p>
            </div>
          </div>
          <div className="hidden lg:block"><Button href={to('hire-talent')} arrow>Discuss your requirement</Button></div>
        </div>

        {/* Desktop: wheel */}
        <div className="reveal from-right relative mx-auto hidden aspect-square w-full max-w-[580px] lg:block">
          <div aria-hidden className="absolute inset-[11%] rounded-full bg-st-cream" />
          <div aria-hidden className="absolute inset-[11%] animate-spin-slow rounded-full border-2 border-dashed border-st-blue/35" />
          <div aria-hidden className="absolute inset-[11%] transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `rotate(${angle}deg)` }}>
            <span className="absolute bottom-1/2 left-1/2 top-0 w-1 -translate-x-1/2 rounded-full bg-gradient-to-t from-transparent from-35% to-st-coral" />
          </div>
          <div aria-hidden className="absolute left-1/2 top-1/2 grid h-[32%] w-[32%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-xl shadow-st-ink/10">
            <img src={mark} alt="" className="h-[62%] w-[72%] animate-float object-contain [animation-duration:5s]" />
          </div>

          <ul>
            {SOLUTIONS.map((x, n) => {
              const Icon = SOL_ICONS[n]
              const on = n === active
              return (
                <li key={x.title} className="absolute" style={position(n)}>
                  <button type="button" aria-pressed={on} onClick={() => pick(n)} onMouseEnter={() => pick(n)} onFocus={() => pick(n)}
                    className="absolute flex w-36 -translate-x-1/2 -translate-y-9 flex-col items-center gap-2 text-center">
                    <span className={`grid h-[72px] w-[72px] place-items-center rounded-full transition duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${on ? `scale-115 shadow-xl shadow-st-ink/25 ${TONES[n % TONES.length]}` : 'bg-white text-st-ink shadow-md ring-1 ring-st-ink/10'}`}>
                      <Icon size={28} strokeWidth={1.75} />
                    </span>
                    <span className={`rounded-xl bg-white px-2.5 py-1 text-sm font-semibold leading-tight shadow-sm ring-1 ring-st-ink/5 transition duration-500 ${on ? 'translate-y-1.5 text-st-coral-deep' : 'text-st-ink'}`}>{x.title}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Phones and tablets: full list */}
        <div className="lg:hidden">
          <ul className="stagger relative space-y-7 sm:grid sm:grid-cols-2 sm:gap-8 sm:space-y-0">
            {SOLUTIONS.map((x, n) => {
              const Icon = SOL_ICONS[n]
              return (
                <li key={x.title} className="flex gap-4">
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${TONES[n % TONES.length]}`}><Icon size={24} strokeWidth={1.75} /></span>
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-st-ink">{x.title}</h3>
                    <p className="mt-1 text-slate-600">{x.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="mt-9"><Button href={to('hire-talent')} arrow>Discuss your requirement</Button></div>
        </div>
      </div>
    </section>
  )
}
