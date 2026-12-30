import { useEffect, useRef, useState } from 'react'
import { CONTACT } from '../data'

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function SmartImg({ src, alt, className = '', fetchPriority }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <div role="img" aria-label={alt}
        className={`bg-gradient-to-br from-st-blue via-st-teal to-st-orange ${className}`} />
    )
  return <img src={src} alt={alt} loading={fetchPriority === 'high' ? 'eager' : 'lazy'} fetchPriority={fetchPriority} decoding="async" onError={() => setFailed(true)} className={className} />
}

export function SectionTitle({ eyebrow, title, sub, light = false, align = 'center' }) {
  const left = align === 'left'
  return (
    <div className={`reveal mb-12 max-w-2xl ${left ? 'text-left' : 'mx-auto text-center'}`}>
      <span className={`font-script text-2xl ${light ? 'text-st-orange' : 'text-st-coral-deep'}`}>{eyebrow}</span>
      <h2 className={`mt-1 text-3xl font-bold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-st-ink'}`}>{title}</h2>
      <div className={`brand-bar mt-4 h-1 w-24 rounded-full ${left ? '' : 'mx-auto'}`} />
      {sub && <p className={`mt-4 ${light ? 'text-white/80' : 'text-slate-600'}`}>{sub}</p>}
    </div>
  )
}

export function Counter({ to, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (reducedMotion()) { setVal(to); return }
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration)
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal, .stagger').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-st-ink">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-xs font-medium text-st-rose">{error}</span>}
    </label>
  )
}

/* The email address; in narrow columns it wraps after "sourcetrace" instead of mid-word. */
export function EmailText() {
  const [start, ...rest] = CONTACT.email.split(/(?=consulting)/)
  return <span className="min-w-0 break-words">{start}<wbr />{rest.join('')}</span>
}

export const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-st-teal focus:ring-4 focus:ring-st-teal/15'

export function Tilt({ children, className = '', max = 10 }) {
  const ref = useRef(null)
  const [style, setStyle] = useState({})
  const move = (e) => {
    if (window.matchMedia('(hover: none)').matches || reducedMotion()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setStyle({
      transform: `perspective(800px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateY(-6px)`,
      '--gx': `${(x + 0.5) * 100}%`, '--gy': `${(y + 0.5) * 100}%`,
    })
  }
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => setStyle({})} style={style}
      className={`relative transition-transform duration-200 ease-out [transform-style:preserve-3d] ${className}`}>
      {children}
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [background:radial-gradient(240px_circle_at_var(--gx)_var(--gy),rgba(2,169,156,.16),transparent_70%)] group-hover:opacity-100" />
    </div>
  )
}

export function useToast() {
  const [msg, setMsg] = useState('')
  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(''), 1800)
    return () => clearTimeout(t)
  }, [msg])
  const node = (
    <div role="status" aria-live="polite"
      className={`fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-st-ink px-5 py-3 text-sm font-medium text-white shadow-2xl transition-all duration-300 ${msg ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
      ✓ {msg}
    </div>
  )
  return [setMsg, node]
}
