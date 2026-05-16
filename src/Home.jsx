import { Link } from 'react-router-dom'
import ImageSection from './components/ImageSection'
import { usePageMeta } from './hooks/usePageMeta'

function Home() {
  usePageMeta({
    title: 'Mobility Reimagined for a Future-Ready World',
    description: 'GenZen EmiGO Mobility provides eMobility as a Service — 100% electric fleet, zero CAPEX, pay-per-trip. Corporate transport, EV buses, and smart mobility solutions across India.',
    path: '/',
  })
  return (
    <>
      <section id="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">eMobility as a Service</div>
            <h1 className="hero-title">
              Mobility<br />
              <em>Reimagined</em>
            </h1>
            <p className="hero-sub">
              Future-ready smart electric transport for individuals and corporates — pay-per-trip, zero CAPEX, 100% clean mobility.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary">
                Explore Services →
              </Link>
              <Link to="/quotation" className="btn btn-outline">
                Get Quote
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div className="container">
            <div className="stats-row">
              <div className="stat-item">
                <div className="stat-num">100<span>%</span></div>
                <div className="stat-label">Electric Fleet</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">₹0</div>
                <div className="stat-label">CAPEX Required</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">4<span>+</span></div>
                <div className="stat-label">Mobility Segments</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">2025</div>
                <div className="stat-label">Founded & Operational</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="green-band">
        <div className="marquee">
          <div className="marquee-item">GenZ Commute <span className="marquee-dot"></span></div>
          <div className="marquee-item">eMobility as a Service <span className="marquee-dot"></span></div>
          <div className="marquee-item">Zero CAPEX <span className="marquee-dot"></span></div>
          <div className="marquee-item">100% EV Fleet <span className="marquee-dot"></span></div>
          <div className="marquee-item">Smart Infrastructure <span className="marquee-dot"></span></div>
          <div className="marquee-item">FEaaS Solutions <span className="marquee-dot"></span></div>
          <div className="marquee-item">Pay Per Trip <span className="marquee-dot"></span></div>
          <div className="marquee-item">GenZ Commute <span className="marquee-dot"></span></div>
          <div className="marquee-item">eMobility as a Service <span className="marquee-dot"></span></div>
          <div className="marquee-item">Zero CAPEX <span className="marquee-dot"></span></div>
          <div className="marquee-item">100% EV Fleet <span className="marquee-dot"></span></div>
          <div className="marquee-item">Smart Infrastructure <span className="marquee-dot"></span></div>
          <div className="marquee-item">FEaaS Solutions <span className="marquee-dot"></span></div>
          <div className="marquee-item">Pay Per Trip <span className="marquee-dot"></span></div>
        </div>
      </div>

      <ImageSection
        image="https://media.istockphoto.com/id/1662932717/photo/electric-car-charging.jpg?s=612x612&w=0&k=20&c=5-2LuMaljusapLEVo8kom3_W7IYFCsB9OueyQQqiegY="
        alt="EV Charging Infrastructure"
        title="Sustainability"
        subtitle="Driving the Future with Clean Energy"
        content="Our 100% electric fleet powered by smart infrastructure delivers a sustainable transport ecosystem. Zero emissions, maximum impact — building greener cities through scalable eMaaS solutions."
        reverse={false}
      />

      <section id="verticals">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Our Verticals</div>
            <h2>Smart mobility across every segment</h2>
            <p>Choose the solution that fits your mobility needs</p>
          </div>
          <div className="verticals-grid">
            <div className="vertical-card fade-up fade-up-d1">
              <div className="vc-img">
                <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80" alt="GenZ Commute" loading="lazy" />
              </div>
              <div className="vc-body">
                <h3>GenZ Commute</h3>
                <p>Passenger transport for employees and commuters via electric 4-wheelers</p>
                <Link to="/services/genz-commute" className="vc-link">Explore →</Link>
              </div>
            </div>
            <div className="vertical-card fade-up fade-up-d2">
              <div className="vc-img">
                <img src="https://images.unsplash.com/photo-1606229365485-93a3b8ee0385?w=400&q=80" alt="Swift Links" loading="lazy" />
              </div>
              <div className="vc-body">
                <h3>Swift Links</h3>
                <p>First- and last-mile connectivity via electric 2- and 3-wheelers</p>
                <Link to="/services/swift-links" className="vc-link">Explore →</Link>
              </div>
            </div>
            <div className="vertical-card fade-up fade-up-d3">
              <div className="vc-img">
                <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&q=80" alt="ThouZen Transits" loading="lazy" />
              </div>
              <div className="vc-body">
                <h3>ThouZen Transits</h3>
                <p>Electric buses for public and corporate transport</p>
                <Link to="/services/thouzen-transits" className="vc-link">Explore →</Link>
              </div>
            </div>
            <div className="vertical-card fade-up fade-up-d4">
              <div className="vc-img">
                <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=80" alt="MegaMotion Fleet" loading="lazy" />
              </div>
              <div className="vc-body">
                <h3>MegaMotion Fleet</h3>
                <p>Heavy EV logistics and inter-city goods transport</p>
                <Link to="/services/megamotion-fleet" className="vc-link">Explore →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fleet-highlights">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Our Fleet</div>
            <h2>Purpose-built EVs for every journey</h2>
            <p>Our cars and buses are carefully selected for reliability, range and passenger comfort — with zero range anxiety.</p>
          </div>
          <div className="fleet-grid">
            <div className="fleet-card fade-up">
              <div className="fleet-media">
                <img src="https://images.overdrive.in/uploads/2024/09/Untitled-design-2024-09-11T154643.675-2024-09-6fa28f80cb8298ae92fa9966b28c2bd0-900x506.png" alt="MG Windsor EV" loading="lazy" />
              </div>
              <h4>MG Windsor EV</h4>
              <p>Premium 4-seater for corporate and executive commutes — spacious, stylish, and fully electric.</p>
            </div>
            <div className="fleet-card fade-up fade-up-d1">
              <div className="fleet-media">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTEqRzeCt0_cKlRrZJJLz9Wh8a-6xpNQ1cDw&s" alt="Tata Tigor EV" loading="lazy" />
              </div>
              <h4>Tata Tigor EV</h4>
              <p>Reliable sedan for daily corporate employee transport — proven performance across city routes.</p>
            </div>
            <div className="fleet-card fade-up fade-up-d2">
              <div className="fleet-media">
                <img src="https://mgmotor.scene7.com/is/image/mgmotor/cm-img-dsc-0191?$mg-rgb-tablet-image-responsive$&fmt=png-alpha" alt="MG Comet EV" loading="lazy" />
              </div>
              <h4>MG Comet EV</h4>
              <p>Compact and agile for hyper-local urban mobility — ideal for last-mile and campus routes.</p>
            </div>
            <div className="fleet-card fade-up fade-up-d3">
              <div className="fleet-media">
                <img src="https://img.gaadicdn.com/images/car-images/large/Tata/Tiago-EV/6279/1760081660233/225_Teal-Blue_193646.jpg" alt="Tata Tiago EV" loading="lazy" />
              </div>
              <h4>Tata Tiago EV</h4>
              <p>Efficient and affordable EV hatchback — perfect for on-demand individual and shared city rides.</p>
            </div>
            <div className="fleet-card fade-up fade-up-d4">
              <div className="fleet-media">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4u-56d59Ji67D-mzUdI2GXP44uoqfw-NwRg&s" alt="EV bus" loading="lazy" />
              </div>
              <h4>EV Buses</h4>
              <p>High-capacity electric buses for corporate employee transport and institutional mobility needs.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="infra-usps">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Why EmiGO</div>
            <h2>Built to run — every single day</h2>
            <p>Our competitive edge is operational control — we own and manage our charging infrastructure so your fleet never stops.</p>
          </div>
          <div className="infra-feature fade-up">
            <img
              src="https://images.unsplash.com/photo-1647891296213-c7f7f7c67a0d?w=800&q=80"
              alt="EV Charging Infrastructure"
            />
          </div>
          <div className="usp-grid">
            <div className="usp-card fade-up">
              <div className="usp-badge">01</div>
              <h4>Own Charging Infrastructure</h4>
              <p>We operate our own EV charging stations — no dependence on third-party networks. Guaranteed uptime and energy efficiency for your fleet.</p>
            </div>
            <div className="usp-card fade-up fade-up-d1">
              <div className="usp-badge">02</div>
              <h4>No Range Anxiety</h4>
              <p>100% EV fleet with Lithium, Solar and Hydrogen-hybrid options. Our charging-first approach eliminates range concerns entirely.</p>
            </div>
            <div className="usp-card fade-up fade-up-d2">
              <div className="usp-badge">03</div>
              <h4>Smart Fleet Management</h4>
              <p>Real-time tracking, route optimisation and operational intelligence ensure safety, punctuality and seamless passenger experience.</p>
            </div>
            <div className="usp-card fade-up fade-up-d3">
              <div className="usp-badge">04</div>
              <h4>Strategic Partnerships</h4>
              <p>Market penetration through a vast network of strategic partnerships — bringing you proven EV brands and reliable service relationships.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="vision">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Vision & Mission</div>
            <h2>Driving India's clean mobility future</h2>
          </div>
          <div className="vm-grid">
            <div className="vm-card fade-up">
              <div className="vm-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="36" height="36" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>Our Vision</h3>
              <blockquote>
                "Building a Greener EARTH — Bridging Growth &amp; Sustainability through <em>eMaaS</em>, Fleet Electrification as a Service (FEaaS) &amp; Smart Infrastructure."
              </blockquote>
            </div>
            <div className="vm-card fade-up fade-up-d2">
              <div className="vm-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="36" height="36" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <h3>Our Mission</h3>
              <blockquote>
                "Driving India's transition to a cleaner, smarter future by deploying scalable <em>eMaaS &amp; FEaaS solutions</em> and Smart Infrastructure."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section id="cta-section">
        <div className="container">
          <div className="cta-content fade-up">
            <h2>Get a Custom Mobility Solution</h2>
            <p>Need help finding the right transportation solution for your business?</p>
            <div className="cta-buttons">
              <Link to="/quotation" className="btn btn-primary">
                Request Quote
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
