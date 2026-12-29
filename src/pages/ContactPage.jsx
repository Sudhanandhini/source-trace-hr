import PageHero from '../components/PageHero'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'

export default function ContactPage() {
  return (
    <>
      <PageHero crumb="Contact" title="Let’s Build Your Team Together"
        sub="Call, email or visit us in JP Nagar, Bangalore, or send an enquiry and we’ll get back to you." />
      <Contact />
      <FAQ />
    </>
  )
}
