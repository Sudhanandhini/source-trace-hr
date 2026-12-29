import { IMAGES, to } from '../data'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import About from '../components/About'
import ClosingCta from '../components/ClosingCta'

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About Us" title="Building Teams, Empowering Businesses" image={IMAGES.hero} imageAlt="A team in discussion around a table"
        sub="We help organizations across India identify, attract and hire the right talent, and help candidates find meaningful careers.">
        <Button href={to('hire-talent')} arrow>Hire Talent</Button>
        <Button href={to('services')} kind="outline">Our Services</Button>
      </PageHero>
      <About />
      <ClosingCta />
    </>
  )
}
