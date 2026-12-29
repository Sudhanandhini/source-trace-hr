import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import IndustriesPage from './pages/IndustriesPage'
import WhyUsPage from './pages/WhyUsPage'
import ContactPage from './pages/ContactPage'
import HireTalentPage from './pages/HireTalentPage'
import ExecutiveSearchPage from './pages/ExecutiveSearchPage'
import PartnerPage from './pages/PartnerPage'
import CareersPage from './pages/CareersPage'

// Keys match data-page on #root in each HTML file
const PAGES = {
  home: Home,
  about: AboutPage,
  services: ServicesPage,
  industries: IndustriesPage,
  'why-us': WhyUsPage,
  contact: ContactPage,
  'hire-talent': HireTalentPage,
  'executive-search': ExecutiveSearchPage,
  'partner-with-us': PartnerPage,
  careers: CareersPage,
}

const root = document.getElementById('root')
const page = root.dataset.page
const Page = PAGES[page]

createRoot(root).render(
  <StrictMode>
    <App page={page}><Page /></App>
  </StrictMode>
)
