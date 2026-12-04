import { useState } from 'react'
import { isEmail, isNonEmpty, isPhone } from '../utils/validation.js'

const OFFICES = [
  {
    city: 'Warsaw',
    address: 'ul. Marszałkowska 142, 00-061 Warszawa',
    hours: 'Mon–Fri 08:00–18:00',
    phone: '+48 22 123 45 67',
  },
  {
    city: 'Kraków',
    address: 'ul. Pawia 5, 31-154 Kraków',
    hours: 'Mon–Fri 09:00–17:00',
    phone: '+48 12 345 67 89',
  },
  {
    city: 'Katowice',
    address: 'ul. Mariacka 15, 40-014 Katowice',
    hours: 'Mon–Fri 09:00–17:00',
    phone: '+48 32 456 78 90',
  },
]

const TOPICS = [
  'Partnership & weekly fee',
  'Registration documents',
  'Legalization support',
  'Other enquiry',
]

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  office: '',
  topic: '',
  message: '',
}

export default function Offices() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function validate() {
    const next = {}
    if (!isNonEmpty(form.name)) next.name = 'Enter your name.'
    if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
    if (!isPhone(form.phone)) next.phone = 'Enter a valid phone number.'
    if (!form.office) next.office = 'Select an office.'
    if (!form.topic) next.topic = 'Choose a topic.'
    if (form.message.trim().length < 20) next.message = 'Message must be at least 20 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  function resetForm() {
    setForm(EMPTY_FORM)
    setErrors({})
    setSubmitted(false)
  }

  return (
    <div className="offices-page">
      <section className="section offices-hero">
        <div className="section-head">
          <p className="eyebrow">Offices & Contact</p>
          <h1>Talk to the partnership desk</h1>
        </div>
        <article className="card company-overview">
          <h2>Company overview</h2>
          <p>
            Taxi Partner is a Polish fleet partnership for taxi drivers and couriers. We charge a flat
            170 PLN weekly fee — never a percentage of your fare — and pay out the same day you complete shifts.
          </p>
          <p>
            Walk-in desks in Warsaw, Kraków, and Katowice help with registration, legalization paperwork, and
            matching you to Bolt, Uber Eats, Wolt, or Glovo runs. Message us first for same-day appointments.
          </p>
        </article>
      </section>

      <section className="section" aria-labelledby="locations-heading">
        <div className="section-head">
          <h2 id="locations-heading">Office locations</h2>
          <p>Bring your licence and right-to-work documents. Partnership hours below.</p>
        </div>
        <div className="office-locations">
          {OFFICES.map((office) => (
            <article className="card office-card" key={office.city}>
              <h3>{office.city}</h3>
              <p>{office.address}</p>
              <p>
                <span className="office-meta-label">Hours</span> {office.hours}
              </p>
              <p>
                <span className="office-meta-label">Phone</span>{' '}
                <a href={`tel:${office.phone.replace(/\s/g, '')}`}>{office.phone}</a>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact-section" aria-labelledby="contact-heading">
        <div className="section-head">
          <h2 id="contact-heading">Contact / enquiry</h2>
          <p>We reply on business days within a few hours. Fields marked required must be filled.</p>
        </div>

        {submitted ? (
          <article className="card confirm-card">
            <p className="eyebrow">Message sent</p>
            <h3>Thanks — the desk has your enquiry</h3>
            <p>
              A partnership coordinator at {form.office} will contact you at {form.email} about
              &ldquo;{form.topic}&rdquo;.
            </p>
            <button className="btn btn-accent" type="button" onClick={resetForm}>
              Send another message
            </button>
          </article>
        ) : (
          <form className="card enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <FormField
                id="contact-name"
                label="Full name"
                required
                value={form.name}
                error={errors.name}
                onChange={(value) => updateField('name', value)}
                autoComplete="name"
              />
              <FormField
                id="contact-email"
                label="Email"
                required
                type="email"
                value={form.email}
                error={errors.email}
                onChange={(value) => updateField('email', value)}
                autoComplete="email"
              />
              <FormField
                id="contact-phone"
                label="Phone"
                required
                type="tel"
                value={form.phone}
                error={errors.phone}
                onChange={(value) => updateField('phone', value)}
                autoComplete="tel"
              />
              <label className="field" htmlFor="contact-office">
                <span className="field-label">Preferred office *</span>
                <select
                  id="contact-office"
                  value={form.office}
                  aria-invalid={Boolean(errors.office)}
                  aria-describedby={errors.office ? 'contact-office-error' : undefined}
                  onChange={(event) => updateField('office', event.target.value)}
                >
                  <option value="">Select office</option>
                  {OFFICES.map((office) => (
                    <option key={office.city} value={office.city}>
                      {office.city}
                    </option>
                  ))}
                </select>
                {errors.office && (
                  <span className="field-error" id="contact-office-error" role="alert">
                    {errors.office}
                  </span>
                )}
              </label>
              <label className="field" htmlFor="contact-topic">
                <span className="field-label">Topic *</span>
                <select
                  id="contact-topic"
                  value={form.topic}
                  aria-invalid={Boolean(errors.topic)}
                  aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                  onChange={(event) => updateField('topic', event.target.value)}
                >
                  <option value="">Select topic</option>
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                {errors.topic && (
                  <span className="field-error" id="contact-topic-error" role="alert">
                    {errors.topic}
                  </span>
                )}
              </label>
            </div>
            <label className="field" htmlFor="contact-message">
              <span className="field-label">Message *</span>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                onChange={(event) => updateField('message', event.target.value)}
              />
              {errors.message && (
                <span className="field-error" id="contact-message-error" role="alert">
                  {errors.message}
                </span>
              )}
            </label>
            <button className="btn btn-accent" type="submit">
              Send enquiry
            </button>
          </form>
        )}
      </section>
    </div>
  )
}

function FormField({ id, label, value, error, onChange, type = 'text', autoComplete, required }) {
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">
        {label}
        {required ? ' *' : ''}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <span className="field-error" id={`${id}-error`} role="alert">
          {error}
        </span>
      )}
    </label>
  )
}