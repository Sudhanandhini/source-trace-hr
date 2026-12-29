import { SERVICES, INDUSTRIES } from '../data'
import PageHero from '../components/PageHero'
import EnquirySection from '../components/EnquirySection'

const STEPS = [
  { title: 'We understand the requirement', text: 'Role, culture, expectations and business priorities.' },
  { title: 'We source candidates', text: 'Portals, networks, referrals, our database and direct search.' },
  { title: 'We screen and shortlist', text: 'On experience, skills, suitability and your expectations.' },
  { title: 'We coordinate interviews', text: 'Scheduling and follow-ups with both sides.' },
  { title: 'We follow up until joining', text: 'So an accepted offer becomes a new colleague.' },
]

// /hire-talent/?service=it or ?industry=BFSI arrives from the Services and Industries pages
const params = new URLSearchParams(window.location.search)
const PREFILL = {
  service: SERVICES.find((s) => s.key === params.get('service'))?.title ?? '',
  industry: INDUSTRIES.find((i) => i === params.get('industry')) ?? '',
}

export default function HireTalentPage() {
  return (
    <>
      <PageHero crumb="Hire Talent" title="Tell Us Who You Need to Hire"
        sub="A single niche role or a large bulk hiring project: share the basics and we’ll come back to discuss the details." />
      <EnquirySection kind="hire" initial={PREFILL} title="How it works" steps={STEPS} />
    </>
  )
}
