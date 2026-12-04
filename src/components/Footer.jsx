export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">Taxi Partner</p>
          <p className="footer-note">
            A flat weekly fleet partnership for taxi drivers and couriers. Keep the fare. We keep the paperwork moving.
          </p>
        </div>
        <div className="footer-links">
          <button type="button" onClick={() => onNavigate('home')}>Home</button>
          <button type="button" onClick={() => onNavigate('services')}>Services</button>
          <button type="button" onClick={() => onNavigate('offices')}>Offices & Contact</button>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Taxi Partner. All rights reserved.</p>
      </div>
    </footer>
  )
}
