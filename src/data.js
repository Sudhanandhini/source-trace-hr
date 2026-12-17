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
  { id: 'services', label: 'Service' },
  { id: 'careers', label: 'Careers' },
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

export const SERVICES = [
  {
    key: 'it',
    short: 'IT & Non-IT',
    title: 'Recruitment IT & Non-IT',
    color: 'st-blue',
    image: u('photo-1600880292203-757bb62b4baf'),
    text: 'We specialise in hiring IT professionals for information technology positions across a variety of industries, along with Non-IT professionals for vast sectors such as Banking, Retail, Insurance and Pharmaceuticals. We also have the skill to design solutions and guide your teams, implement them, track development and measure success criteria.',
    points: ['IT & technology roles', 'Banking, Retail, Insurance, Pharma', 'Solution design & guidance', 'Measurable success criteria'],
  },
  {
    key: 'hr',
    short: 'Outsourcing HR',
    title: 'Outsourcing HR',
    color: 'st-teal',
    image: u('photo-1626863905121-3b0c0ed7b94c'),
    text: 'Save time while we focus on the details. Save money as we protect you from non-compliance issues. Grow and keep your focus on increasing revenue — while you retain full control over your employees.',
    points: ['Save time on the details', 'Stay compliant', 'Focus on revenue growth', 'Full control of your people'],
  },
  {
    key: 'perm',
    short: 'Permanent Staffing',
    title: 'Permanent Staffing',
    color: 'st-orange',
    image: u('photo-1589386417686-0d34b5903d23'),
    text: 'Our permanent staffing solutions give you access to fully screened and qualified candidates in any industry. A strong team of consultants is dedicated to helping your company achieve its business objectives. Our foolproof process ensures we offer the best candidates at any level, with the fastest turnaround time.',
    points: ['Fully screened candidates', 'Any industry, any level', 'Dedicated consultants', 'Fastest turnaround'],
  },
  {
    key: 'rpo',
    short: 'RPO',
    title: 'Recruitment Process Outsourcing (RPO)',
    color: 'st-coral',
    image: u('photo-1542744173-8e7e53415bb0'),
    text: 'RPO addresses end-to-end requirements from clients across levels — ideal for start-ups, new projects, plant expansion, scaling teams and geographical expansion. It saves significant time and money, removes the need for an in-house recruiting team, and lets us mobilise our resources for large-volume hiring, personnel management, administration and logistics.',
    points: ['End-to-end hiring', 'Start-ups & expansions', 'Large-volume responses', 'Reasonable costs'],
  },
  {
    key: 'train',
    short: 'Training & Development',
    title: 'Training and Development',
    color: 'st-ink',
    image: u('photo-1517245386807-bb43f82c33c4'),
    text: 'An intensive programme covering all things recruitment — from sourcing to screening to interviewing — so you can identify the best candidates and ensure a smooth onboarding process. We also enhance general and professional skills: leadership, motivation, attitude and more, covering skill gaps, future learning and change management.',
    points: ['Sourcing to interviewing', 'Leadership & soft skills', 'Close skill gaps', 'Change management'],
  },
]

export const INDUSTRIES = ['IT', 'Telecom', 'Banking', 'Insurance', 'Pharmaceuticals', 'Engineering', 'Consulting', 'Management', 'Education', 'Retail']

export const VALUES = ['Continual Improvement', 'Total Quality Management', 'Deployment', 'Doing right things at right time']

export const FEATURES = [
  'Maintains complete database of employees',
  'Maintains complete organisation database (companies, locations, divisions, departments)',
  'Facilitates manpower projection for future periods',
  'Maintains manpower requisition details',
  'Maintains applicant databank',
  'Keeps track of all recruitment activities',
  'Applicant verification',
  'Applicant short-listing',
  'Applicant evaluation',
  'Final selection',
]

export const WHY = [
  { title: 'Specialised team', text: 'A dedicated team manages the connection between candidate and brand, recruiting to your organisation’s standards in the interview process.' },
  { title: 'Right fit, every time', text: 'We examine and take the skilled, talented person who fits your team — aligning only exceptional people to the top jobs.' },
  { title: 'Thorough screening', text: 'Candidates are screened against your organisation’s set standards before they move to the next round of interviews.' },
  { title: 'Experienced professionals', text: 'Our experts handle a broad range of industries and complex resource needs with confidence.' },
]
