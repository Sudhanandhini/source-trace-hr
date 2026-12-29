import { IMAGES, INDUSTRIES, COMMITMENT } from '../data'
import { SectionTitle, SmartImg } from './ui'

/* Company introduction, used on the Home and About pages. Children appear below the text (e.g. a link). */
export default function WhoWeAre({ children }) {
  return (
    <>
      <SectionTitle eyebrow="Who we are" title="A Recruitment Firm Built on Passion" />

      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal from-left relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-gradient-to-br from-st-orange to-st-coral" />
          <SmartImg src={IMAGES.about} alt="Source Trace recruitment team at work" className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
          <div className="absolute -bottom-6 -right-2 rounded-2xl bg-white px-6 py-4 shadow-xl sm:-right-6">
            <div className="font-script text-2xl text-st-rose">Established 2022</div>
            <div className="text-xs font-medium text-slate-500">Recruitment across India</div>
          </div>
        </div>

        <div className="reveal from-right space-y-5 text-slate-600">
          <p className="text-lg font-medium text-st-ink">
            Source Trace Consulting is a recruitment and talent acquisition firm established in 2022, committed to
            helping organizations identify, attract and hire the right talent.
          </p>
          <p>
            We provide customized recruitment solutions to businesses across diverse industries, supporting their
            workforce requirements with a focus on quality, efficiency and timely delivery. We specialize in
            Healthcare, IT, Corporate, Sales and Non-IT Recruitment, catering to junior, mid-level and senior-level
            positions across India.
          </p>
          <p>
            Recruitment is not just a service for us; it is our core business and passion. We believe in building
            long-term relationships with clients by delivering dependable hiring support and creating meaningful
            career opportunities for candidates.
          </p>
          <p className="font-display text-lg font-semibold text-st-ink">Our commitment is simple: <span className="font-script text-2xl font-bold text-st-teal-deep">{COMMITMENT}</span></p>
          <div className="stagger flex flex-wrap gap-2 pt-2">
            {INDUSTRIES.map((i) => (
              <span key={i} className="rounded-full border border-st-teal/30 bg-st-teal/5 px-3 py-1 text-xs font-medium text-st-ink">{i}</span>
            ))}
          </div>
          {children}
        </div>
      </div>
    </>
  )
}
