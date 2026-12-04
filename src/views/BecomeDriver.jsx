import { useState } from 'react'
import { isEmail, isNonEmpty, isPhone, makeApplicationRef } from '../utils/validation.js'

const STEPS = ['Role & city', 'Your details', 'Review & submit']

const ROLES = [
  { id: 'taxi', label: 'Taxi Driver', hint: 'Passenger trips with a licensed fleet partnership.' },
  { id: 'courier', label: 'Courier', hint: 'Food and parcel runs on delivery apps.' },
]

const CITIES = ['Warsaw', 'Kraków', 'Katowice', 'Wrocław']

const VEHICLES = [
  { id: 'own', label: 'Own Car' },
  { id: 'fleet', label: 'Fleet Rental' },
  { id: 'ebike', label: 'E-Bike or Scooter' },
]

const EMPTY = {
  role: '',
  city: '',
  fullName: '',
  phone: '',
  email: '',
  vehicle: '',
  terms: false,
}

function labelForRole(id) {
  return ROLES.find((item) => item.id === id)?.label ?? id
}

function labelForVehicle(id) {
  return VEHICLES.find((item) => item.id === id)?.label ?? id
}

export default function BecomeDriver() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [referenceId, setReferenceId] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function validateStep(current) {
    const next = {}

    if (current === 1) {
      if (!form.role) next.role = 'Choose taxi or courier.'
      if (!form.city) next.city = 'Select your home city.'
    }

    if (current === 2) {
      if (!isNonEmpty(form.fullName)) next.fullName = 'Enter your full name.'
      if (!isPhone(form.phone)) next.phone = 'Enter a valid phone number (9+ digits).'
      if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
      if (!form.vehicle) next.vehicle = 'Pick a vehicle option.'
    }

    if (current === 3) {
      if (!form.terms) next.terms = 'You must accept the partnership terms to submit.'
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  function goNext() {
    if (!validateStep(step)) return
    setStep((value) => Math.min(3, value + 1))
  }

  function goBack() {
    setErrors({})
    setStep((value) => Math.max(1, value - 1))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validateStep(3)) return
    setReferenceId(makeApplicationRef())
    setSubmitted(true)
  }

  function startOver() {
    setForm(EMPTY)
    setErrors({})
    setStep(1)
    setReferenceId('')
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <section className="section apply" aria-labelledby="apply-success-heading">
        <article className="card confirm-card">
          <p className="eyebrow">Application received</p>
          <h1 id="apply-success-heading">You are on the list</h1>
          <p>
            Our partnership desk will call or email within one business day. Keep your reference ID handy.
          </p>
          <p className="ref-id" aria-label="Application reference">
            <span>Reference</span>
            <strong>{referenceId}</strong>
          </p>
          <dl className="summary-list">
            <SummaryRow label="Role" value={labelForRole(form.role)} />
            <SummaryRow label="City" value={form.city} />
            <SummaryRow label="Name" value={form.fullName} />
            <SummaryRow label="Vehicle" value={labelForVehicle(form.vehicle)} />
          </dl>
          <button className="btn btn-accent" type="button" onClick={startOver}>
            Submit another application
          </button>
        </article>
      </section>
    )
  }

  return (
    <div className="apply">
      <div className="section-head">
        <p className="eyebrow">Become a Driver</p>
        <h1>Start your partnership application</h1>
        <p>Three short steps. No payment today — just the details we need to match you with shifts.</p>
      </div>

      <WizardProgress step={step} />

      <form className="wizard card" onSubmit={handleSubmit} noValidate>
        {step === 1 && (
          <fieldset className="wizard-step">
            <legend className="sr-only">Step 1: Role and city</legend>
            <h2>What do you want to drive?</h2>
            <div className="choice-grid">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  className={`choice-card${form.role === role.id ? ' is-selected' : ''}`}
                  aria-pressed={form.role === role.id}
                  onClick={() => updateField('role', role.id)}
                >
                  <span className="choice-title">{role.label}</span>
                  <span className="choice-hint">{role.hint}</span>
                </button>
              ))}
            </div>
            {errors.role && <p className="field-error">{errors.role}</p>}

            <h3 className="step-subhead">Home city</h3>
            <div className="chip-row" role="group" aria-label="City">
              {CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`chip${form.city === city ? ' is-selected' : ''}`}
                  aria-pressed={form.city === city}
                  onClick={() => updateField('city', city)}
                >
                  {city}
                </button>
              ))}
            </div>
            {errors.city && <p className="field-error">{errors.city}</p>}
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="wizard-step">
            <legend className="sr-only">Step 2: Personal details and vehicle</legend>
            <h2>Personal details</h2>
            <div className="form-grid">
              <FormField
                id="apply-name"
                label="Full Name"
                value={form.fullName}
                error={errors.fullName}
                onChange={(value) => updateField('fullName', value)}
                autoComplete="name"
              />
              <FormField
                id="apply-phone"
                label="Phone"
                value={form.phone}
                error={errors.phone}
                onChange={(value) => updateField('phone', value)}
                type="tel"
                autoComplete="tel"
              />
              <FormField
                id="apply-email"
                label="Email"
                value={form.email}
                error={errors.email}
                onChange={(value) => updateField('email', value)}
                type="email"
                autoComplete="email"
                className="full"
              />
            </div>

            <h3 className="step-subhead">Vehicle option</h3>
            <div className="choice-grid choice-grid--compact">
              {VEHICLES.map((vehicle) => (
                <button
                  key={vehicle.id}
                  type="button"
                  className={`choice-card${form.vehicle === vehicle.id ? ' is-selected' : ''}`}
                  aria-pressed={form.vehicle === vehicle.id}
                  onClick={() => updateField('vehicle', vehicle.id)}
                >
                  <span className="choice-title">{vehicle.label}</span>
                </button>
              ))}
            </div>
            {errors.vehicle && <p className="field-error">{errors.vehicle}</p>}
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="wizard-step">
            <legend className="sr-only">Step 3: Review and submit</legend>
            <h2>Review your application</h2>
            <dl className="summary-list summary-list--review">
              <SummaryRow label="Role" value={labelForRole(form.role)} />
              <SummaryRow label="City" value={form.city || '—'} />
              <SummaryRow label="Full Name" value={form.fullName} />
              <SummaryRow label="Phone" value={form.phone} />
              <SummaryRow label="Email" value={form.email} />
              <SummaryRow label="Vehicle" value={labelForVehicle(form.vehicle)} />
            </dl>

            <label className={`check-row${errors.terms ? ' has-error' : ''}`}>
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(event) => updateField('terms', event.target.checked)}
              />
              <span>
                I agree to the 170 PLN weekly partnership fee, instant payout terms, and fleet documentation checks.
              </span>
            </label>
            {errors.terms && <p className="field-error">{errors.terms}</p>}
          </fieldset>
        )}

        <div className="wizard-actions">
          {step > 1 ? (
            <button className="btn btn-ghost" type="button" onClick={goBack}>
              Back
            </button>
          ) : (
            <span />
          )}
          {step < 3 ? (
            <button className="btn btn-accent" type="button" onClick={goNext}>
              Next
            </button>
          ) : (
            <button className="btn btn-accent" type="submit">
              Submit application
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

function WizardProgress({ step }) {
  return (
    <ol className="wizard-progress" aria-label="Application progress">
      {STEPS.map((label, index) => {
        const number = index + 1
        const done = step > number
        const active = step === number
        return (
          <li
            key={label}
            className={`wizard-progress-step${done ? ' is-done' : ''}${active ? ' is-active' : ''}`}
            aria-current={active ? 'step' : undefined}
          >
            <span className="wizard-progress-dot">{done ? '✓' : number}</span>
            <span className="wizard-progress-label">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

function FormField({ id, label, value, error, onChange, type = 'text', autoComplete, className = '' }) {
  return (
    <label className={`field${className ? ` ${className}` : ''}`} htmlFor={id}>
      <span className="field-label">{label}</span>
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

function SummaryRow({ label, value }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value || '—'}</dd>
    </>
  )
}