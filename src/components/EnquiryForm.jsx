import { useEffect, useState } from 'react'
import { Send, CheckCircle2, Copy } from 'lucide-react'
import { CONTACT, SERVICES, INDUSTRIES } from '../data'
import { Field, inputCls, useToast } from './ui'

const NAME = { k: 'name', label: 'Name', required: 'Please enter your name', placeholder: 'Your name', auto: 'name' }
const COMPANY = { k: 'company', label: 'Company', required: 'Please enter your company', placeholder: 'Company name', auto: 'organization' }
const EMAIL = { k: 'email', label: 'Email', type: 'email', required: 'Enter a valid email', placeholder: 'you@company.com', auto: 'email' }
const PHONE = { k: 'phone', label: 'Phone', type: 'tel', required: 'Enter a valid phone number', placeholder: '+91 ...', auto: 'tel' }
const MESSAGE = { k: 'message', label: 'Anything else we should know?', type: 'textarea', placeholder: 'Skills, timelines, budget...' }
const SERVICE = { k: 'service', label: 'Service you’re interested in', type: 'chips', options: SERVICES.map((s) => ({ value: s.title, label: s.short })) }
const INDUSTRY = { k: 'industry', label: 'Industry', options: [...INDUSTRIES, 'Other'] }

/* One entry per form on the site. `subject` builds the email subject line. */
const FORMS = {
  general: {
    title: 'Send us an enquiry', button: 'Send enquiry',
    subject: (f) => `Enquiry – ${f.service || 'General'}`,
    fields: [SERVICE, NAME, { ...COMPANY, required: undefined }, EMAIL, { ...PHONE, required: undefined },
      { ...MESSAGE, label: 'Message', required: 'Tell us a little about your requirement', placeholder: 'How can we help?' }],
  },
  hire: {
    title: 'Submit your hiring requirement', button: 'Submit requirement',
    subject: (f) => `Hiring requirement – ${f.role} (${f.company})`,
    fields: [SERVICE, NAME, COMPANY, { ...EMAIL, label: 'Work email' }, PHONE,
      { k: 'role', label: 'Role(s) to fill', required: 'Tell us the role you’re hiring for', placeholder: 'e.g. Staff Nurse, Sales Manager' },
      { k: 'positions', label: 'Number of positions', options: ['1', '2–5', '6–20', '21–50', 'More than 50'] },
      INDUSTRY,
      { k: 'location', label: 'Job location', placeholder: 'City or cities' },
      { ...MESSAGE, label: 'Requirement details' }],
  },
  executive: {
    title: 'Start a confidential search', button: 'Request a discussion',
    subject: (f) => `Executive search – ${f.role} (${f.company})`,
    fields: [NAME, { k: 'designation', label: 'Your designation', placeholder: 'e.g. CEO, HR Head', auto: 'organization-title' }, COMPANY, { ...EMAIL, label: 'Work email' }, PHONE,
      { k: 'role', label: 'Position to fill', required: 'Tell us the position', placeholder: 'e.g. Head of Operations' },
      INDUSTRY,
      { k: 'location', label: 'Job location', placeholder: 'City or cities' },
      { ...MESSAGE, label: 'About the mandate', placeholder: 'Responsibilities, must-have experience, timelines...' }],
  },
  partner: {
    title: 'Tell us about your company', button: 'Send partnership enquiry',
    subject: (f) => `Partnership enquiry – ${f.company}`,
    fields: [NAME, COMPANY, { ...EMAIL, label: 'Work email' }, PHONE,
      { k: 'partnership', label: 'Type of partnership', options: ['Vendor empanelment', 'Permanent staffing', 'Bulk or turnkey hiring', 'Temporary staffing', 'India hiring for an international company', 'Not sure yet'] },
      INDUSTRY,
      { ...MESSAGE, placeholder: 'Empanelment process, typical roles, hiring locations...' }],
  },
  resume: {
    title: 'Your details', button: 'Continue to email',
    subject: (f) => `Resume – ${f.name}${f.role ? ` – ${f.role}` : ''}`,
    note: '(Please attach your resume to this email before sending.)',
    fields: [{ ...NAME, label: 'Full name' }, { ...EMAIL, placeholder: 'you@example.com' }, PHONE,
      { k: 'experience', label: 'Experience', required: 'Select your experience', options: ['Fresher', '1–3 years', '3–7 years', '7–12 years', '12+ years / Leadership'] },
      { ...INDUSTRY, label: 'Preferred industry' },
      { k: 'location', label: 'Preferred location', placeholder: 'City or cities' },
      { k: 'role', label: 'Role you’re looking for', placeholder: 'e.g. Java Developer, HR Executive', wide: true }],
  },
}

const VALID = { email: /^\S+@\S+\.\S+$/, tel: /^[+\d\s()-]{10,}$/ }

const check = (fields, form) => Object.fromEntries(fields.flatMap((f) => {
  const v = (form[f.k] ?? '').trim()
  const bad = v ? VALID[f.type] && !VALID[f.type].test(v) : f.required
  return bad ? [[f.k, f.required || `Enter a valid ${f.label.toLowerCase()}`]] : []
}))

/* `initial` pre-fills fields. Pass a stable object; a new one is merged into what's already typed. */
export default function EnquiryForm({ kind, initial }) {
  const { title, button, subject, note, fields } = FORMS[kind]
  const [form, setForm] = useState(initial ?? {})
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const [toast, toastNode] = useToast()

  useEffect(() => {
    if (!initial) return
    setForm((f) => ({ ...f, ...initial }))
    setSent(null)
  }, [initial])

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    const er = check(fields, form)
    setErrors(er)
    const first = fields.find((f) => er[f.k])
    if (first) { e.currentTarget.elements[first.k]?.focus(); return }
    const lines = fields.map((f) => `${f.label}: ${form[f.k]?.trim() || '-'}`)
    const body = [...lines, ...(note ? ['', note] : [])].join('\n')
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject(form))}&body=${encodeURIComponent(body)}`
    setSent(body)
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(sent); toast('Details copied') } catch { toast('Copy not available') }
  }

  if (sent) {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center py-12 text-center">
        {toastNode}
        <CheckCircle2 size={56} className="text-st-teal-deep" />
        <h2 className="mt-5 text-3xl font-bold text-st-ink">One last step</h2>
        <p className="mt-3 max-w-md text-slate-600">
          Your email app should have opened with these details filled in. {kind === 'resume' ? 'Attach your resume and press send.' : 'Press send and our team will get back to you.'}
        </p>
        <div className="mt-6 max-w-md rounded-2xl bg-st-cream p-5 text-sm text-slate-600">
          Nothing opened? Copy your details and email them to{' '}
          <a className="break-all font-semibold text-st-blue-deep underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          {kind === 'resume' && ' with your resume'}.
          <button type="button" onClick={copy} className="mx-auto mt-4 flex items-center gap-2 rounded-full bg-st-ink px-5 py-2.5 font-semibold text-white hover:bg-st-blue-deep">
            <Copy size={15} /> Copy details
          </button>
        </div>
        <button type="button" onClick={() => setSent(null)} className="mt-6 text-sm font-semibold text-st-coral-deep hover:underline">Back to the form</button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2 className="text-2xl font-bold text-st-ink sm:text-3xl">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          if (f.type === 'chips') {
            return (
              <fieldset key={f.k} className="sm:col-span-2">
                <legend className="mb-2.5 text-sm font-medium text-st-ink">{f.label}</legend>
                <div className="flex flex-wrap gap-2">
                  {f.options.map(({ value, label }) => {
                    const on = form[f.k] === value
                    return (
                      <button type="button" key={value} aria-pressed={on} onClick={() => set(f.k, on ? '' : value)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${on ? 'border-st-teal-deep bg-st-teal-deep text-white shadow-md' : 'border-slate-200 bg-white text-st-ink hover:border-st-teal hover:bg-st-teal/5'}`}>
                        {on && <span aria-hidden className="mr-1">✓</span>}{label}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            )
          }
          const props = {
            name: f.k, className: inputCls, value: form[f.k] ?? '', autoComplete: f.auto,
            'aria-invalid': !!errors[f.k], onChange: (e) => set(f.k, e.target.value),
          }
          return (
            <div key={f.k} className={f.type === 'textarea' || f.wide ? 'sm:col-span-2' : ''}>
              <Field label={f.required ? `${f.label} *` : f.label} error={errors[f.k]}>
                {f.options ? (
                  <select {...props}>
                    <option value="">Select</option>
                    {f.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea {...props} rows={4} maxLength={1000} placeholder={f.placeholder} />
                ) : (
                  <input {...props} type={f.type ?? 'text'} maxLength={150} placeholder={f.placeholder} />
                )}
              </Field>
            </div>
          )
        })}
      </div>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs text-slate-500">
          This opens your email app with the details filled in.{kind === 'resume' && ' Attach your resume there before sending.'}
        </p>
        <button className="shine group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-st-coral-deep px-8 py-4 font-semibold text-white shadow-lg shadow-st-coral/30 transition hover:-translate-y-0.5 hover:bg-st-rose">
          {button} <Send size={18} className="transition group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  )
}
