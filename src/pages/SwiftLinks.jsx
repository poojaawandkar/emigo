import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

function SwiftLinks() {
  usePageMeta({
    title: 'Swift Links — Electric Micro Mobility',
    description: 'First- and last-mile connectivity via electric 2- and 3-wheelers. EmiGO\'s Swift Links bridges transit hubs to your door — clean, fast, and affordable.',
    path: '/services/swift-links',
  })
  return (
    <>
      <section id="hero">
        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1800&q=80')" }}></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">Swift Links</div>
            <h1 className="hero-title">
              Micro Mobility<br />
              <em>for first- and last-mile journeys</em>
            </h1>
            <p className="hero-sub">
              A nimble EV network of 2- and 3-wheelers making every short route fast, clean and well connected.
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
          <h2>Micro mobility with high connectivity</h2>
          <p>Swift Links closes the gap between transit hubs and destinations through efficient electric 2- and 3-wheeler services.</p>
        </div>
        <ul className="usp-grid">
          <li className="usp-card fade-up">First-mile and last-mile connectivity solutions</li>
          <li className="usp-card fade-up fade-up-d1">Electric 2-wheeler and 3-wheeler fleets</li>
          <li className="usp-card fade-up fade-up-d2">Convenient hub-to-door transport</li>
          <li className="usp-card fade-up fade-up-d3">Scalable local mobility networks</li>
        </ul>
      </section>

      <section className="container">
        <div className="section-header fade-up">
          <div className="section-label">Use Cases</div>
          <h2>Smart micro mobility for every need</h2>
        </div>
        <div className="usp-grid">
          <div className="usp-card fade-up">
            <h4>Corporate</h4>
            <p>Employee first- and last-mile pickups to offices and campuses.</p>
          </div>
          <div className="usp-card fade-up fade-up-d1">
            <h4>Individual</h4>
            <p>Quick and affordable short-distance trips for daily commuters.</p>
          </div>
          <div className="usp-card fade-up fade-up-d2">
            <h4>Logistics</h4>
            <p>Small cargo and shopper delivery in busy urban neighborhoods.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default SwiftLinks
