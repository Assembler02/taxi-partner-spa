const TAXI_REQUIREMENTS = [
  'Category B licence held for at least 2 years',
  'Valid medical certificate',
  'Right to work in Poland',
  'Recent driving record with no serious offences',
  'Smartphone with a data plan',
]

const COURIER_REQUIREMENTS = [
  'Bicycle, scooter, or car in roadworthy condition',
  'Right to work in Poland',
  'Smartphone with a data plan',
  'Insulated bag for food runs (we will point you to one)',
  'Availability for peak evening or weekend shifts',
]

const SUPPORT = [
  {
    title: 'Work authorization',
    text: 'We review what your permit allows before you sign, so the first week is not a surprise.',
  },
  {
    title: 'Residence guidance',
    text: 'Registration, address proof, and the documents fleets ask for — listed in the order you need them.',
  },
  {
    title: 'Fleet insurance',
    text: 'Passenger and delivery cover coordinated with the car you actually drive.',
  },
  {
    title: 'Plain-language contract',
    text: 'The weekly fee, payout timing, and what happens if you pause are written without fine print tricks.',
  },
]

export default function Services() {
  return (
    <div className="services">
      <section className="recruit-banner">
        <div>
          <p className="eyebrow">Recruitment</p>
          <h1>Drivers and couriers, this week</h1>
          <p>
            Bring your licence and the right to work. We match you to taxi shifts or delivery runs and keep the weekly fee at 170 PLN.
          </p>
        </div>
        <p className="recruit-stat">
          <strong>170 PLN</strong>
          <span>weekly partnership fee, then you keep the fare</span>
        </p>
      </section>

      <section className="section" aria-labelledby="compare-heading">
        <div className="section-head">
          <h2 id="compare-heading">Choose your registration</h2>
          <p>Same partnership desk. Different road. Pick the path that matches the vehicle you already have.</p>
        </div>
        <div className="compare-grid">
          <article className="card compare-card">
            <p className="card-kicker">Passenger trips</p>
            <h3>Taxi Driver</h3>
            <p className="card-lead">
              Licensed drivers who want a flat weekly fee instead of a cut of every fare.
            </p>
            <h4>Requirements</h4>
            <ul className="req-list">
              {TAXI_REQUIREMENTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="fee-note">170 PLN weekly · instant payouts</p>
          </article>
          <article className="card compare-card">
            <p className="card-kicker">Food and parcels</p>
            <h3>Courier</h3>
            <p className="card-lead">
              Bike, scooter, and car couriers who want flexible shifts across the delivery apps.
            </p>
            <h4>Requirements</h4>
            <ul className="req-list">
              {COURIER_REQUIREMENTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="fee-note">Same weekly partnership · instant payouts</p>
          </article>
        </div>
      </section>

      <section className="section support" aria-labelledby="support-heading">
        <div className="section-head">
          <h2 id="support-heading">Legalization & Support</h2>
          <p>New to driving in Poland? A partner walks the documents with you before the first shift.</p>
        </div>
        <div className="support-grid">
          {SUPPORT.map((item) => (
            <article className="card support-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
