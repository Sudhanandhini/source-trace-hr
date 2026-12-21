import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import ServiceFinder from './components/ServiceFinder'
import Industries from './components/Industries'
import WhyUs from './components/WhyUs'
import Careers from './components/Careers'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import { useReveal } from './components/ui'

export default function App() {
  const [service, setService] = useState(0)
  useReveal()

  const pickService = (n) => {
    setService(n)
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-st-ink focus:px-5 focus:py-3 focus:text-white">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Services active={service} setActive={setService} />
        {/* <ServiceFinder onPick={pickService} /> */}
        <Industries />
        <WhyUs />
        <Careers />
        <FAQ />
        <Contact />
      </main>
      <Footer onPickService={pickService} />
    </>
  )
}
