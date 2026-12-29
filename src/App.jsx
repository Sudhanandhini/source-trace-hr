import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import { useReveal } from './components/ui'

export default function App({ page, children }) {
  useReveal()

  // The browser looks for #section before React has rendered it, so jump there once content exists
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-st-ink focus:px-5 focus:py-3 focus:text-white">Skip to content</a>
      <ScrollProgress />
      <Header page={page} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </>
  )
}
