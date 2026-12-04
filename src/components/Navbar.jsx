import { useState } from 'react'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'offices', label: 'Offices & Contact' },
]

export default function Navbar({ view, onNavigate }) {
  const [open, setOpen] = useState(false)

  function go(id) {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-inner">
        <button className="brand" type="button" onClick={() => go('home')}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <rect width="32" height="32" rx="8" fill="#00a8e8" />
              <path d="M6 20h20l-1.7-5.4a2.6 2.6 0 0 0-2.5-1.8H10.2a2.6 2.6 0 0 0-2.5 1.8L6 20Z" fill="#06111d" />
              <rect x="12.2" y="9" width="7.6" height="2.8" rx="0.8" fill="#06111d" />
              <circle cx="11" cy="21.4" r="1.7" fill="#f4f7fb" />
              <circle cx="21" cy="21.4" r="1.7" fill="#f4f7fb" />
            </svg>
          </span>
          Taxi Partner
        </button>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>

        <div className={`nav-panel${open ? ' is-open' : ''}`} id="primary-menu">
          <ul className="nav-links">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  className={`nav-link${view === link.id ? ' is-active' : ''}`}
                  aria-current={view === link.id ? 'page' : undefined}
                  onClick={() => go(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-accent nav-cta" type="button" onClick={() => go('services')}>
            Become a Driver
          </button>
        </div>
      </div>
    </nav>
  )
}
