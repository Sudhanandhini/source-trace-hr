import { useEffect, useState } from 'react'
import { Send, CheckCircle2, FileUp } from 'lucide-react'
import { CONTACT, SERVICES, INDUSTRIES, to } from '../data'
import { EmailText, Field, inputCls } from './ui'

const NAME = { k: 'name', label: 'Name', type: 'name', required: 'Enter your name using letters only', placeholder: 'Your name', auto: 'name' }
const COMPANY = { k: 'company', label: 'Company', required: 'Please enter your company', placeholder: 'Company name', auto: 'organization' }
const EMAIL = { k: 'email', label: 'Email', type: 'email', required: 'Enter a valid email', placeholder: 'you@company.com', auto: 'email' }
const PHONE = { k: 'phone', label: 'Phone', type: 'tel', required: 'Enter a 10-digit phone number', placeholder: 'e.g. 9876543210', auto: 'tel' }
const MESSAGE = { k: 'message', label: 'Tell us more', type: 'textarea', placeholder: 'Skills, timelines, budget...' }
const SERVICE = { k: 'service', label: 'Service you’re interested in', type: 'chips', options: SERVICES.map((s) => ({ value: s.title, label: s.short })) }
const INDUSTRY = { k: 'industry', label: 'Industry', options: [...INDUSTRIES, 'Other'] }

/* One entry per form on the site. Every field is required; `required` is an optional custom error message.
   Field keys must match FORMS in public/api/send.php, which checks them again and sends the email. */
const FORMS = {
  general: {
    title: 'Send us an enquiry', button: 'Send enquiry',
    fields: [SERVICE, NAME, COMPANY, EMAIL, PHONE,
      { ...MESSAGE, label: 'Message', required: 'Tell us a little about your requirement', placeholder: 'How can we help?' }],
  },
  hire: {
    title: 'Submit your hiring requirement', button: 'Submit requirement',
    fields: [SERVICE, NAME, COMPANY, { ...EMAIL, label: 'Work email' }, PHONE,
      { k: 'role', label: 'Role(s) to fill', required: 'Tell us the role you’re hiring for', placeholder: 'e.g. Staff Nurse, Sales Manager' },
      { k: 'positions', label: 'Number of positions', options: ['1', '2–5', '6–20', '21–50', 'More than 50'] },
      INDUSTRY,
      { k: 'location', label: 'Job location', placeholder: 'City or cities' },
      { ...MESSAGE, label: 'Requirement details' }],
  },
  executive: {
    title: 'Start a confidential search', button: 'Request a discussion',
    fields: [NAME, { k: 'designation', label: 'Your designation', placeholder: 'e.g. CEO, HR Head', auto: 'organization-title' }, COMPANY, { ...EMAIL, label: 'Work email' }, PHONE,
      { k: 'role', label: 'Position to fill', required: 'Tell us the position', placeholder: 'e.g. Head of Operations' },
      INDUSTRY,
      { k: 'location', label: 'Job location', placeholder: 'City or cities' },
      { ...MESSAGE, label: 'About the mandate', placeholder: 'Responsibilities, must-have experience, timelines...' }],
  },
  partner: {
    title: 'Tell us about your company', button: 'Send partnership enquiry',
    fields: [NAME, COMPANY, { ...EMAIL, label: 'Work email' }, PHONE,
      { k: 'partnership', label: 'Type of partnership', options: ['Vendor empanelment', 'Permanent staffing', 'Bulk or turnkey hiring', 'Temporary staffing', 'India hiring for an international company', 'Not sure yet'] },
      INDUSTRY,
      { ...MESSAGE, placeholder: 'Empanelment process, typical roles, hiring locations...' }],
  },
  resume: {
    title: 'Your details', button: 'Submit resume',
    fields: [{ ...NAME, label: 'Full name' }, { ...EMAIL, placeholder: 'you@example.com' }, PHONE,
      { k: 'experience', label: 'Experience', required: 'Select your experience', options: ['Fresher', '1–3 years', '3–7 years', '7–12 years', '12+ years / Leadership'] },
      { ...INDUSTRY, label: 'Preferred industry' },
      { k: 'location', label: 'Preferred location', placeholder: 'City or cities' },
      { k: 'role', label: 'Role you’re looking for', placeholder: 'e.g. Java Developer, HR Executive', wide: true },
      { k: 'resume', label: 'Resume (PDF only)', type: 'file', required: 'Choose your resume as a PDF', wide: true }],
  },
}

const VALID = { name: /\p{L}/u, email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, tel: /^\d{10}$/ }
// What can be typed: names take letters only, phone numbers take 10 digits only.
// A pasted or auto-filled number may start with +91 or 0, which is dropped.
const CLEAN = {
  name: (v) => v.replace(/[^\p{L}\p{M}\s.'’-]/gu, ''),
  tel: (v) => v.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '').slice(0, 10),
}

const MAX_MB = 5
const fileError = (file) => {
  if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== 'application/pdf')) return 'Only PDF files are accepted'
  if (file.size > MAX_MB * 1024 * 1024) return `Your PDF must be ${MAX_MB} MB or smaller`
}

const check = (fields, form) => Object.fromEntries(fields.flatMap((f) => {
  const v = f.type === 'file' ? form[f.k] : (form[f.k] ?? '').trim()
  const ok = v && (!VALID[f.type] || VALID[f.type].test(v))
  return ok ? [] : [[f.k, f.required ?? (f.options ? 'Please choose an option' : 'This field is required')]]
}))

// When a form ends with a message box, that last row takes any spare height, so the form fills its card.
const messageRows = (fields) => {
  if (fields.at(-1).type !== 'textarea') return 'none'
  const full = fields.filter((f) => f.type === 'chips' || f.wide).length
  return `repeat(${full + Math.ceil((fields.length - 1 - full) / 2)}, auto) 1fr`
}

/* `initial` pre-fills fields. Pass a stable object; a new one is merged into what's already typed. */
export default function EnquiryForm({ kind, initial }) {
  const { title, button, fields } = FORMS[kind]
  const [form, setForm] = useState(initial ?? {})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [failure, setFailure] = useState('')

  useEffect(() => {
    if (!initial) return
    setForm((f) => ({ ...f, ...initial }))
    setStatus('idle')
  }, [initial])

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const pickFile = (k, file) => {
    if (!file) return
    const err = fileError(file)
    set(k, err ? null : file)
    setErrors((er) => ({ ...er, [k]: err }))
  }

  const showErrors = (er, formEl) => {
    setErrors(er)
    const first = fields.find((f) => er[f.k])
    const el = first && formEl.elements[first.k]
    if (el) (el.focus ? el : el[0]).focus() // chips share one name, so they come back as a list
    return !!first
  }

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const formEl = e.currentTarget
    setFailure('')
    if (showErrors(check(fields, form), formEl)) return

    const data = new FormData()
    data.append('kind', kind)
    data.append('website', formEl.elements.website.value)
    fields.forEach((f) => data.append(f.k, f.type === 'file' ? form[f.k] : form[f.k].trim()))

    setStatus('sending')
    try {
      const res = await fetch(to('api', 'send.php'), { method: 'POST', body: data })
      const reply = await res.json().catch(() => ({}))
      if (res.ok && reply.ok) {
        setForm({})
        setStatus('sent')
        return
      }
      if (!reply.errors || !showErrors(reply.errors, formEl)) setFailure(reply.error ?? 'Your message could not be sent.')
    } catch {
      setFailure('Your message could not be sent. Check your internet connection.')
    }
    setStatus('idle')
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 size={56} className="text-st-teal-deep" />
        <h2 className="mt-5 text-3xl font-bold text-st-ink">Thank you</h2>
        <p className="mt-3 max-w-md text-slate-600">
          {kind === 'resume' ? 'We’ve received your resume. We’ll contact you when a role matches your experience.' : 'We’ve received your message. Our team will get back to you.'}
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm font-semibold text-st-coral-deep hover:underline">Back to the form</button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex h-full flex-col">
      <h2 className="text-2xl font-bold text-st-ink sm:text-3xl">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">All fields are required.</p>
      {/* Hidden from people; bots that fill it in are ignored by send.php */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div style={{ '--rows': messageRows(fields) }} className="mt-6 grid grow gap-5 sm:grid-cols-2 sm:[grid-template-rows:var(--rows)]">
        {fields.map((f) => {
          if (f.type === 'chips') {
            return (
              <fieldset key={f.k} className="sm:col-span-2">
                <legend className="mb-2.5 text-sm font-medium text-st-ink">{f.label} *</legend>
                <div className="flex flex-wrap gap-2">
                  {f.options.map(({ value, label }) => {
                    const on = form[f.k] === value
                    return (
                      <button type="button" key={value} name={f.k} aria-pressed={on} onClick={() => set(f.k, on ? '' : value)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${on ? 'border-st-teal-deep bg-st-teal-deep text-white shadow-md' : 'border-slate-200 bg-white text-st-ink hover:border-st-teal hover:bg-st-teal/5'}`}>
                        {on && <span aria-hidden className="mr-1">✓</span>}{label}
                      </button>
                    )
                  })}
                </div>
                {errors[f.k] && <span role="alert" className="mt-1 block text-xs font-medium text-st-rose">{errors[f.k]}</span>}
              </fieldset>
            )
          }
          const props = {
            name: f.k, className: inputCls, value: form[f.k] ?? '', autoComplete: f.auto,
            'aria-invalid': !!errors[f.k], onChange: (e) => set(f.k, CLEAN[f.type]?.(e.target.value) ?? e.target.value),
          }
          return (
            <div key={f.k} className={f.type === 'textarea' ? 'flex flex-col sm:col-span-2 *:flex *:grow *:flex-col' : f.wide ? 'sm:col-span-2' : ''}>
              <Field label={`${f.label} *`} error={errors[f.k]}>
                {f.options ? (
                  <select {...props}>
                    <option value="">Select</option>
                    {f.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === 'file' ? (
                  <span className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-st-cream px-4 py-4 text-sm transition focus-within:border-st-teal focus-within:ring-4 focus-within:ring-st-teal/15 hover:border-st-teal">
                    <FileUp size={20} className="shrink-0 text-st-teal-deep" />
                    <span className={`min-w-0 break-all ${form[f.k] ? 'font-medium text-st-ink' : 'text-slate-500'}`}>
                      {form[f.k]?.name ?? `Choose a PDF, up to ${MAX_MB} MB`}
                    </span>
                    <input type="file" name={f.k} accept=".pdf,application/pdf" className="sr-only" aria-invalid={!!errors[f.k]}
                      onChange={(e) => { pickFile(f.k, e.target.files[0]); e.target.value = '' }} />
                  </span>
                ) : f.type === 'textarea' ? (
                  <textarea {...props} className={`${inputCls} grow`} rows={4} maxLength={1000} placeholder={f.placeholder} />
                ) : (
                  <input {...props} type={!f.type || f.type === 'name' ? 'text' : f.type} maxLength={f.type === 'tel' ? 20 : 150} placeholder={f.placeholder} />
                )}
              </Field>
            </div>
          )
        })}
      </div>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="alert" className="max-w-xs text-sm font-medium text-st-coral-deep">
          {failure && <>{failure} You can also email us at <a className="underline" href={`mailto:${CONTACT.email}`}><EmailText /></a>.</>}
        </p>
        <button disabled={status === 'sending'} className="shine group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-st-coral-deep px-8 py-4 font-semibold text-white shadow-lg shadow-st-coral/30 transition hover:-translate-y-0.5 hover:bg-st-rose disabled:cursor-wait disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : button} <Send size={18} className="transition group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  )
}
