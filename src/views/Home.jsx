const BENEFITS = [
  {
    title: 'Fast Registration',
    text: 'One document pack, a short review, and a clear start date. Most partners are cleared to drive within a few days.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M16 9.5v7l4.5 2.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Courier Services',
    text: 'Food and parcel runs with Bolt, Uber Eats, Wolt, and Glovo — one partnership, flexible shifts, same-day payouts.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="6" y="11" width="20" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6 15h20M12 11V8.5h8V11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Legalization Support',
    text: 'Work authorization, residence paperwork, and fleet documents explained in plain language before your first shift.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 5.5 7 9.2v6.4c0 5.2 3.6 8.8 9 10.9 5.4-2.1 9-5.7 9-10.9V9.2L16 5.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m12.2 16.2 2.5 2.5 5.1-5.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

const PARTNERS = ['Bolt', 'Uber Eats', 'Wolt', 'Glovo']

export default function Home({ onNavigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Fleet partnership</p>
          <h1>Keep What You Earn</h1>
          <p className="lede">
            A flat 170 PLN weekly fee. No percentage taken from your fares. Payouts land the same day you drive.
          </p>
          <div className="hero-actions">
            <button className="btn btn-accent" type="button" onClick={() => onNavigate('services')}>
              Apply Now
            </button>
            <button className="btn btn-ghost" type="button" onClick={() => onNavigate('services')}>
              View services
            </button>
          </div>
        </div>
        <TaxiIllustration />
      </section>

      <section className="section" aria-labelledby="benefits-heading">
        <div className="section-head">
          <h2 id="benefits-heading">Built for people who drive for a living</h2>
          <p>Registration, delivery work, and paperwork — handled as one partnership.</p>
        </div>
        <div className="card-grid">
          {BENEFITS.map((item) => (
            <article className="card benefit-card" key={item.title}>
              <span className="icon-badge">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="partner-strip" aria-label="Delivery and ride partners">
        <p>Drive and deliver with</p>
        <ul>
          {PARTNERS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </>
  )
}

function TaxiIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg className="taxi-svg" viewBox="0 0 560 340" role="img">
        <title>Stylized taxi illustration</title>
        <defs>
          <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#14304a" />
            <stop offset="1" stopColor="#0d1f33" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7ad7ff" />
            <stop offset="1" stopColor="#00a8e8" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="60%" r="50%">
            <stop offset="0" stopColor="#00a8e8" stopOpacity="0.35" />
            <stop offset="1" stopColor="#00a8e8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="280" cy="250" rx="210" ry="46" fill="url(#glow)" />
        <path d="M70 248h430" stroke="#1c3a56" strokeWidth="2" />
        <g>
          <rect x="214" y="78" width="92" height="26" rx="6" fill="#00a8e8" />
          <text x="260" y="96" textAnchor="middle" fill="#04131f" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="700">
            TAXI
          </text>
          <rect x="256" y="104" width="8" height="22" fill="#00a8e8" />
          <path
            d="M92 214h368c8 0 14-6 14-14v-18c0-22-16-38-42-46l-46-28c-14-8-30-14-48-14H214c-22 0-42 8-56 22l-38 42c-10 12-16 26-16 42v8c0 10 8 18 18 18h6Z"
            fill="url(#body)"
            stroke="#1e4668"
            strokeWidth="2"
          />
          <path d="M188 116h168c16 0 28 6 38 18l22 28H150l18-26c8-12 18-20 20-20Z" fill="url(#glass)" opacity="0.9" />
          <path d="M248 118v44M318 118v44" stroke="#06111d" strokeWidth="3" opacity="0.45" />
          <path d="M118 196h314" stroke="#00a8e8" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <rect x="96" y="186" width="22" height="10" rx="3" fill="#d7f3ff" />
          <rect x="430" y="186" width="16" height="10" rx="2" fill="#ffb020" />
          <circle cx="168" cy="214" r="28" fill="#06111d" stroke="#9fdfff" strokeWidth="6" />
          <circle cx="168" cy="214" r="10" fill="#00a8e8" />
          <circle cx="392" cy="214" r="28" fill="#06111d" stroke="#9fdfff" strokeWidth="6" />
          <circle cx="392" cy="214" r="10" fill="#00a8e8" />
        </g>
      </svg>
    </div>
  )
}
