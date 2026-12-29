import { ChevronRight } from 'lucide-react'
import { to } from '../data'
import { SmartImg } from './ui'

/* Opening section of every inner page. Without an image it stays compact, so forms start higher up. */
export default function PageHero({ crumb, title, sub, image, imageAlt = '', children }) {
  return (
    <section className="relative overflow-hidden bg-st-cream pt-[116px]">
      <div aria-hidden className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(3,52,127,.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className={`relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:pb-20 lg:pt-14 ${image ? 'grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]' : ''}`}>
        <div className="reveal">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <li><a href={to()} className="hover:text-st-blue-deep hover:underline">Home</a></li>
              <li aria-hidden><ChevronRight size={14} /></li>
              <li aria-current="page" className="text-st-ink">{crumb}</li>
            </ol>
          </nav>
          <h1 className="mt-5 max-w-3xl text-[2rem] font-bold leading-[1.12] text-st-ink sm:text-5xl">{title}</h1>
          <div className="brand-bar mt-5 h-1 w-24 origin-left rounded-full" />
          <p className="mt-5 max-w-2xl leading-relaxed text-slate-600 sm:text-lg">{sub}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="reveal from-right relative mx-auto w-full max-w-[500px]">
            <div aria-hidden className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-[3rem] bg-st-orange" />
            <div aria-hidden className="absolute -bottom-3 -right-3 h-24 w-24 rounded-br-[3rem] bg-st-teal" />
            <SmartImg src={image} alt={imageAlt} fetchPriority="high" className="relative aspect-[4/3] w-full rounded-[2.5rem] border-8 border-white object-cover shadow-2xl shadow-st-ink/20" />
          </div>
        )}
      </div>
    </section>
  )
}
