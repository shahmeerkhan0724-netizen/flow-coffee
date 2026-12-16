import { useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa6'
import { LuCheck, LuChevronDown } from 'react-icons/lu'
import { whatsappLink } from '../data/businessInfo'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  reason: 'General enquiry',
  message: '',
}

const reasons = [
  'General enquiry',
  'Menu question',
  'Visit / table enquiry',
  'Feedback',
  'Something else',
]

const validators = {
  name: (value) => (value.trim().length >= 2 ? '' : 'Please enter your name.'),
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
      ? ''
      : 'Please enter a valid email address.',
  phone: (value) =>
    !value.trim() || /^[0-9+()\s-]{7,20}$/.test(value.trim())
      ? ''
      : 'Please enter a valid phone number.',
  reason: () => '',
  message: (value) =>
    value.trim().length >= 10 ? '' : 'Please tell us a little more (at least 10 characters).',
}

function validateAll(values) {
  return Object.keys(validators).reduce((errors, field) => {
    const error = validators[field](values[field])
    if (error) errors[field] = error
    return errors
  }, {})
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [waHref, setWaHref] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    if (touched[name]) {
      setErrors((previous) => ({ ...previous, [name]: validators[name](value) }))
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target
    setTouched((previous) => ({ ...previous, [name]: true }))
    setErrors((previous) => ({ ...previous, [name]: validators[name](value) }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateAll(values)
    setErrors(nextErrors)
    setTouched(
      Object.keys(validators).reduce((all, field) => ({ ...all, [field]: true }), {}),
    )

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    const message = [
      'Hello Flow Specialty Coffee! I have an enquiry from your website.',
      '',
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
      `Reason: ${values.reason}`,
      '',
      values.message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n')

    const href = whatsappLink(message)
    setWaHref(href)
    setStatus('ready')
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  function resetForm() {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setStatus('idle')
    setWaHref('')
  }

  const fieldError = (field) =>
    touched[field] && errors[field] ? errors[field] : undefined

  if (status === 'ready') {
    return (
      <div className="flex h-full flex-col justify-center border border-espresso/10 bg-paper p-8 md:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-caramel/20 text-caramel-deep">
          <LuCheck className="h-5 w-5" />
        </span>
        <h3 className="mt-6 text-2xl leading-tight">Your message is ready.</h3>
        <p className="mt-3 text-sm leading-[1.8] text-espresso/60">
          WhatsApp should have opened in a new tab with your message. Press send there and our team
          will get back to you during opening hours.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            <FaWhatsapp className="h-4 w-4" />
            Open WhatsApp again
          </a>
          <button type="button" onClick={resetForm} className="btn btn-outline-dark">
            Write another message
          </button>
        </div>
        <p className="mt-5 text-[0.62rem] leading-relaxed text-espresso/35">
          Nothing is sent automatically. Your message is delivered only once you press send inside
          WhatsApp.
        </p>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border border-espresso/10 bg-paper p-6 md:p-8"
      aria-labelledby="contact-form-heading"
    >
      <h3 id="contact-form-heading" className="text-2xl leading-tight">
        Send us a note.
      </h3>
      <p className="mt-2 text-[0.8rem] leading-relaxed text-espresso/50">
        Fill in the form and we will open a pre-filled WhatsApp message for you to send to our team.
      </p>

      <div className="mt-7 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-espresso/50"
          >
            Name <span className="text-caramel-deep">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(fieldError('name'))}
            aria-describedby={fieldError('name') ? 'contact-name-error' : undefined}
            className={`field ${fieldError('name') ? 'field-error' : ''}`}
            placeholder="Your name"
          />
          {fieldError('name') ? (
            <p id="contact-name-error" className="mt-2 text-[0.68rem] text-red-800">
              {fieldError('name')}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-espresso/50"
          >
            Email <span className="text-caramel-deep">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(fieldError('email'))}
            aria-describedby={fieldError('email') ? 'contact-email-error' : undefined}
            className={`field ${fieldError('email') ? 'field-error' : ''}`}
            placeholder="you@example.com"
          />
          {fieldError('email') ? (
            <p id="contact-email-error" className="mt-2 text-[0.68rem] text-red-800">
              {fieldError('email')}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-espresso/50"
          >
            Phone <span className="text-espresso/25">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(fieldError('phone'))}
            aria-describedby={fieldError('phone') ? 'contact-phone-error' : undefined}
            className={`field ${fieldError('phone') ? 'field-error' : ''}`}
            placeholder="+92 3XX XXXXXXX"
          />
          {fieldError('phone') ? (
            <p id="contact-phone-error" className="mt-2 text-[0.68rem] text-red-800">
              {fieldError('phone')}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-reason"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-espresso/50"
          >
            Reason
          </label>
          <div className="relative">
            <select
              id="contact-reason"
              name="reason"
              value={values.reason}
              onChange={handleChange}
              onBlur={handleBlur}
              className="field appearance-none pr-8"
            >
              {reasons.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>
            <LuChevronDown
              className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/40"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-espresso/50"
          >
            Message <span className="text-caramel-deep">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(fieldError('message'))}
            aria-describedby={fieldError('message') ? 'contact-message-error' : undefined}
            className={`field resize-none ${fieldError('message') ? 'field-error' : ''}`}
            placeholder="How can we help?"
          />
          {fieldError('message') ? (
            <p id="contact-message-error" className="mt-2 text-[0.68rem] text-red-800">
              {fieldError('message')}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-espresso/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[0.62rem] leading-relaxed text-espresso/35">
          We use your details only to respond to this enquiry. No message is sent until you press
          send in WhatsApp.
        </p>
        <button type="submit" className="btn btn-dark shrink-0">
          <FaWhatsapp className="h-4 w-4" />
          Continue on WhatsApp
        </button>
      </div>
    </form>
  )
}
