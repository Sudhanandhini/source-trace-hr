import heroImg from './assets/hero.jpg'
import aboutImg from './assets/about-1.jpg'

export const CONTACT = {
  address: '3rd Floor, Bhoomika Sunrise, JP Nagar 8th Phase, Bangalore',
  phone: '+91 96631 52176',
  phoneHref: 'tel:+919663152176',
  email: 'sourcetraceconsulting@gmail.com',
  hours: 'Monday – Saturday, 9\u00a0AM\u00a0–\u00a07\u00a0PM',
}

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
]

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`
const px = (id, w = 1200, h = 900) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`

export const IMAGES = {
  hero: heroImg,
  heroSmall: 'https://images.unsplash.com/photo-1589386417686-0d34b5903d23?auto=format&fit=crop&w=320&h=320&crop=focalpoint&fp-x=0.55&fp-y=0.3&fp-z=2.2&q=75',
  about: aboutImg,
  quote: u('photo-1451187580459-43490279c0fa'),
  why: u('photo-1556761175-b413da4baf72'),
}

export const TAGLINE = 'Connecting Talent. Creating Opportunities.'
export const COMMITMENT = 'The Right Talent, At The Right Time.'

export const SERVICES = [
  {
    key: 'health',
    short: 'Healthcare',
    title: 'Healthcare Recruitment',
    color: 'st-teal',
    image: u('photo-1576091160550-2173dba999ef'),
    text: 'Recruitment solutions for hospitals, healthcare organizations and medical institutions. We source doctors, specialists, intensivists, RMOs, nurses, paramedical professionals and other healthcare staff.',
    points: ['Doctors & specialists', 'Intensivists & RMOs', 'Nurses & paramedical staff', 'Hospitals & medical institutions'],
  },
  {
    key: 'it',
    short: 'IT',
    title: 'IT Recruitment',
    color: 'st-blue',
    image: u('photo-1600880292203-757bb62b4baf'),
    text: 'Hiring support for IT and technology companies across technical and non-technical roles, including software development, engineering, technical support, IT infrastructure and other specialized positions.',
    points: ['Software development', 'Engineering & tech support', 'IT infrastructure', 'Specialized tech positions'],
  },
  {
    key: 'corp',
    short: 'Corporate',
    title: 'Corporate Recruitment',
    color: 'st-ink',
    image: u('photo-1542744173-8e7e53415bb0'),
    text: 'End-to-end recruitment support for corporate functions such as HR, Finance, Administration, Operations, Customer Support, Business Development and Management.',
    points: ['HR, Finance & Admin', 'Operations', 'Customer Support', 'Business Development & Management'],
  },
  {
    key: 'sales',
    short: 'Sales & BD',
    title: 'Sales & Business Development Recruitment',
    color: 'st-orange',
    image: u('photo-1556761175-b413da4baf72'),
    text: 'Sourcing sales executives, relationship managers, business development professionals, team leaders and sales management talent across industries.',
    points: ['Sales executives', 'Relationship managers', 'BD professionals & team leaders', 'Sales management talent'],
  },
  {
    key: 'nonit',
    short: 'Non-IT & Other',
    title: 'Non-IT & Other Industry Recruitment',
    color: 'st-coral',
    image: u('photo-1589386417686-0d34b5903d23'),
    text: 'Recruitment support across BFSI, FMCG, Retail, Telecom, Manufacturing, Engineering, BPO/ITES, Logistics and other business sectors.',
    points: ['BFSI, FMCG & Retail', 'Telecom & Manufacturing', 'Engineering & Logistics', 'BPO / ITES'],
  },
]

export const SOLUTIONS = [
  { title: 'Permanent Staffing', text: 'Recruitment for junior, mid-level and senior management positions.' },
  { title: 'Bulk Hiring', text: 'Scalable recruitment support for organizations with high-volume manpower requirements.' },
  { title: 'Niche & Executive Hiring', text: 'Targeted sourcing and headhunting for specialized and leadership positions.' },
  { title: 'End-to-End Recruitment', text: 'From understanding job requirements and candidate sourcing to screening, interview coordination and joining follow-ups.' },
  { title: 'Turnkey Recruitment', text: 'Dedicated recruitment support for large-scale hiring projects.' },
  { title: 'Temporary Staffing', text: 'Staffing support based on client requirements.' },
  { title: 'Candidate Screening & Coordination', text: 'Profile evaluation, initial discussions, interview scheduling and candidate follow-ups.' },
]

export const INDUSTRIES = ['Healthcare', 'IT & Technology', 'BFSI', 'FMCG', 'Retail', 'Telecom', 'Manufacturing', 'Engineering', 'BPO / ITES', 'Logistics']

export const LEVELS = ['Junior', 'Mid-level', 'Senior & Leadership']

export const WHY = [
  { title: 'Multi-Industry Expertise', text: 'Recruitment capabilities across Healthcare, IT, Corporate, Sales and Non-IT sectors.' },
  { title: 'Customized Hiring Solutions', text: 'Recruitment strategies designed around individual client requirements.' },
  { title: 'Dedicated Recruitment Support', text: 'Focused sourcing and coordination throughout the hiring process.' },
  { title: 'Extensive Sourcing Network', text: 'Access to candidates through job portals, professional networks, referrals, databases and direct sourcing.' },
  { title: 'Quality-Focused Screening', text: 'Candidate evaluation based on experience, skills, suitability and client expectations.' },
  { title: 'Timely Delivery', text: 'Structured recruitment processes with a focus on agreed hiring timelines.' },
  { title: 'Flexible Hiring Models', text: 'Support for individual positions, niche requirements and bulk recruitment projects.' },
  { title: 'Pan-India Recruitment', text: 'Candidate sourcing and hiring support across multiple locations in India.' },
]

export const MISSION = 'To deliver reliable, efficient and customized recruitment solutions by connecting organizations with the right talent while creating meaningful career opportunities for candidates.'
export const VISION = 'To become a trusted recruitment partner for businesses across India, recognized for our industry knowledge, professional approach, quality hiring and long-term client relationships.'
