import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

function MegaMotionFleet() {
  usePageMeta({
    title: 'MegaMotion Fleet — Heavy EV Logistics',
    description: 'High-capacity electric fleet for inter-city logistics, cargo movement, and large-scale enterprise transport. No ownership, full EV power.',
    path: '/services/megamotion-fleet',
  })
  return (
    <>
      <section id="hero">
        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1601933470096-0e34634ffcde?w=1800&q=80')" }}></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">MegaMotion Fleet</div>
            <h1 className="hero-title">
              Heavy EV Logistics<br />
              <em>for large-scale operations</em>
            </h1>
            <p className="hero-sub">
              High-capacity electric fleet solutions for inter-city logistics, cargo movement, and enterprise transport.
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
          <h2>Large-scale electric fleet operations</h2>
          <p>MegaMotion Fleet powers heavy EV logistics, inter-city cargo routes, and large commercial transport networks.</p>
        </div>
        <ul className="usp-grid">
          <li className="usp-card fade-up">Heavy EV fleet for large operations</li>
          <li className="usp-card fade-up fade-up-d1">Inter-city logistics and cargo transport</li>
          <li className="usp-card fade-up fade-up-d2">Enterprise-ready fleet management</li>
          <li className="usp-card fade-up fade-up-d3">Scalable service for large transport networks</li>
        </ul>
      </section>

      <section className="container">
        <div className="section-header fade-up">
          <div className="section-label">Use Cases</div>
          <h2>Designed for robust logistics</h2>
        </div>
        <div className="usp-grid">
          <div className="usp-card fade-up">
            <h4>Corporate</h4>
            <p>Heavy fleet solutions for enterprise logistics and transport.</p>
          </div>
          <div className="usp-card fade-up fade-up-d1">
            <h4>Individual</h4>
            <p>Large passenger transport for long-distance services.</p>
          </div>
          <div className="usp-card fade-up fade-up-d2">
            <h4>Logistics</h4>
            <p>Electric freight routes and high-capacity delivery networks.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default MegaMotionFleet
