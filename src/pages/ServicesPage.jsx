import { IMAGES, to } from '../data'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import Services from '../components/Services'
import ClosingCta from '../components/ClosingCta'
import Pathways from '../components/Pathways'

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Services" title="Comprehensive Recruitment Solutions" image={IMAGES.team} imageAlt="Colleagues working together at their computers"
        sub="Specialist hiring across Healthcare, IT, Corporate, Sales and Non-IT, for junior, mid-level and senior positions.">
        <Button href={to('hire-talent')} arrow>Hire Talent</Button>
        <Button href={to('executive-search')} kind="outline">Executive Search</Button>
      </PageHero>
      <Services />
      <Pathways />
      <ClosingCta />
    </>
  )
}
