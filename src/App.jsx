import { useState } from 'react'
import Ticker from './components/Ticker.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './views/Home.jsx'
import Services from './views/Services.jsx'
import Offices from './views/Offices.jsx'

export default function App() {
  const [view, setView] = useState('home')

  function navigate(next) {
    setView(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <header className="site-header">
        <Ticker />
        <Navbar view={view} onNavigate={navigate} />
      </header>
      <main id="main">
        {view === 'home' && <Home onNavigate={navigate} />}
        {view === 'services' && <Services />}
        {view === 'offices' && <Offices />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  )
}
