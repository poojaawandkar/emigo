import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

function ThouZenTransits() {
  usePageMeta({
    title: 'ThouZen Transits — EV Bus Networks',
    description: 'Reliable electric bus services for corporate campuses, public routes, and goods movement. Scalable, zero-emission mass transport across India.',
    path: '/services/thouzen-transits',
  })
  return (
    <>
      <section id="hero">
        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1800&q=80')" }}></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">ThouZen Transits</div>
            <h1 className="hero-title">
              EV Bus Networks<br />
              <em>for public and corporate transport</em>
            </h1>
            <p className="hero-sub">
              Reliable electric bus services designed for large-scale passenger and goods movement across cities and campuses.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="section-header fade-up">
          <div className="section-label">Service Overview</div>
          <h2>Sustainable EV bus transport</h2>
          <p>ThouZen Transits delivers clean mass transport for public fleets, corporate shuttle services, and long-haul logistics.</p>
        </div>
        <ul className="usp-grid">
          <li className="usp-card fade-up">Electric bus solutions for public transit</li>
          <li className="usp-card fade-up fade-up-d1">Corporate and campus shuttle services</li>
          <li className="usp-card fade-up fade-up-d2">Goods delivery using 4- and 6-wheeler EVs</li>
          <li className="usp-card fade-up fade-up-d3">Reliable route planning with full fleet support</li>
        </ul>
      </section>

      <section className="container">
        <div className="section-header fade-up">
          <div className="section-label">Use Cases</div>
          <h2>Built for mass and goods transport</h2>
        </div>
        <div className="usp-grid">
          <div className="usp-card fade-up">
            <h4>Corporate</h4>
            <p>Employee transport and shuttle services for large enterprises.</p>
          </div>
          <div className="usp-card fade-up fade-up-d1">
            <h4>Individual</h4>
            <p>City and regional passenger transport with sustainable comfort.</p>
          </div>
          <div className="usp-card fade-up fade-up-d2">
            <h4>Logistics</h4>
            <p>EV-enabled goods delivery for urban and inter-city cargo routes.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default ThouZenTransits
