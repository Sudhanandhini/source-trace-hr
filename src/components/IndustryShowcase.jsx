import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { INDUSTRIES, to } from '../data'
import { INFO } from './Industries'
import { SmartImg, reducedMotion } from './ui'
import Button from './Button'

const ROTATE_MS = 3500

/* Home page industries: the background photo and description follow the highlighted sector.
   Sectors take turns while the section is on screen, until the visitor points at or tabs to one. */
export default function IndustryShowcase() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(() => !reducedMotion())
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState([0]) // photos are only fetched once their sector is shown

  const show = (n) => {
    setActive(n)
    setLoaded((l) => (l.includes(n) ? l : [...l, n]))
  }
  const pick = (n) => { setAuto(false); show(n) }

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || !visible) return
    const t = setTimeout(() => show((active + 1) % INDUSTRIES.length), ROTATE_MS)
    return () => clearTimeout(t)
  }, [auto, visible, active])

  return (
    <section ref={ref} className="on-dark relative overflow-hidden bg-st-night py-16 text-white lg:py-28">
      {loaded.map((n) => (
        <div key={n} aria-hidden className={`absolute inset-0 transition-opacity duration-1000 ${n === active ? 'opacity-100' : 'opacity-0'}`}>
          <SmartImg src={INFO[INDUSTRIES[n]].image} alt="" className="ind-zoom h-full w-full object-cover" />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 bg-st-night/75" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-st-night/80 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="reveal from-left flex flex-col items-start">
          <span className="font-script text-2xl text-st-orange">Industries we serve</span>
          <h2 className="mt-1 text-3xl font-bold sm:text-4xl">Industry-Focused Hiring Expertise</h2>
          <div className="brand-bar mt-4 h-1 w-24 origin-left rounded-full" />
          <div className="mt-8 hidden min-h-40 lg:block">
            <div key={active} className="animate-fadein">
              <p className="font-display text-xl font-bold text-st-orange">{INDUSTRIES[active]}</p>
              <p className="mt-2 max-w-md leading-relaxed text-white/90">{INFO[INDUSTRIES[active]].text}</p>
            </div>
          </div>
          <div className="mt-7 lg:mt-auto"><Button href={to('industries')} kind="orange" arrow>Explore industries</Button></div>
        </div>

        <ul className="stagger grid gap-x-10 sm:grid-cols-2">
          {INDUSTRIES.map((name, n) => {
            const Icon = INFO[name].icon
            const on = n === active
            return (
              <li key={name}>
                <a href={to('industries', `?sector=${encodeURIComponent(name)}#industries`)}
                  onMouseEnter={() => pick(n)} onFocus={() => pick(n)}
                  className="relative flex items-center gap-4 border-b border-white/25 py-4 lg:py-5">
                  <Icon size={24} aria-hidden className={`shrink-0 transition duration-500 ${on ? 'scale-115 text-st-orange' : 'text-white/75'}`} />
                  <span className={`font-display text-xl font-bold transition duration-500 xl:text-2xl ${on ? 'translate-x-1.5 text-white' : 'text-white/80'}`}>{name}</span>
                  <ArrowUpRight size={22} aria-hidden className={`ml-auto shrink-0 text-st-orange transition duration-500 ${on ? '' : '-translate-x-2 translate-y-2 opacity-0'}`} />
                  <span aria-hidden className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-st-orange transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${on ? 'scale-x-100' : 'scale-x-0'}`} />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
