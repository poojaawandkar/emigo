import { Link } from 'react-router-dom'
import ImageSection from '../components/ImageSection'
import { usePageMeta } from '../hooks/usePageMeta'

function GenZCommute() {
  usePageMeta({
    title: 'GenZ Commute — Smart EV Rides',
    description: 'Corporate employee shuttles, daily commutes, and taxi services via 100% electric 4-wheelers. Pay-per-trip, zero CAPEX, zero emissions.',
    path: '/services/genz-commute',
  })
  return (
    <>
      <section id="hero">
        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1800&q=80')" }}></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">GenZ Commute</div>
            <h1 className="hero-title">
              Smart Rides<br />
              <em>for Savvy Minds</em>
            </h1>
            <p className="hero-sub">
              Intra-city and inter-city passenger transport — employee shuttles, daily commutes and taxi services delivered via 100% electric 4-wheelers.
            </p>
            <div className="hero-actions">
              <Link to="/quotation" className="btn btn-primary">
                Get a Quote
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="green-band">
        <div className="marquee">
          <div className="marquee-item">Smart Rides for Savvy Minds <span className="marquee-dot"></span></div>
          <div className="marquee-item">Hyper-Local <span className="marquee-dot"></span></div>
          <div className="marquee-item">Intra-City <span className="marquee-dot"></span></div>
          <div className="marquee-item">Inter-City <span className="marquee-dot"></span></div>
          <div className="marquee-item">Employee Transport <span className="marquee-dot"></span></div>
          <div className="marquee-item">100% Electric <span className="marquee-dot"></span></div>
          <div className="marquee-item">Smart Rides for Savvy Minds <span className="marquee-dot"></span></div>
          <div className="marquee-item">Hyper-Local <span className="marquee-dot"></span></div>
          <div className="marquee-item">Intra-City <span className="marquee-dot"></span></div>
          <div className="marquee-item">Inter-City <span className="marquee-dot"></span></div>
          <div className="marquee-item">Employee Transport <span className="marquee-dot"></span></div>
          <div className="marquee-item">100% Electric <span className="marquee-dot"></span></div>
        </div>
      </div>

      <section style={{ padding: 'var(--section-pad)', background: '#fff' }}>
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Service Overview</div>
            <h2>Passenger-first EV transportation</h2>
            <p>GenZ Commute delivers fast, green and affordable rides for corporate employees, daily commuters, and long-distance travelers — with zero CAPEX and pay-per-trip convenience.</p>
          </div>
        </div>
      </section>

      <ImageSection
        image="https://images.unsplash.com/photo-1647891296213-c7f7f7c67a0d?w=800&q=80"
        alt="EV Charging Station"
        title="Key Features"
        subtitle="Built for modern passenger mobility"
        content="Intra-city and inter-city passenger transport, corporate employee shuttles and TAXIs, flexible booking with pay-per-trip pricing, and our own charging infrastructure for zero downtime."
        reverse={false}
      />

      <section style={{ padding: 'var(--section-pad)', background: 'var(--bg-off)' }}>
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Our Cars</div>
            <h2>A fleet built for every commute</h2>
            <p>Every vehicle is 100% electric, carefully chosen for comfort, reliability, and city performance.</p>
          </div>
          <div className="fleet-grid">
            <div className="fleet-card fade-up">
              <div className="fleet-media">
                <img src="https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80" alt="MG Windsor EV" loading="lazy" />
              </div>
              <h4>MG Windsor EV</h4>
              <p>Premium 4-seater for corporate and executive commutes — spacious, stylish, zero emissions.</p>
            </div>
            <div className="fleet-card fade-up fade-up-d1">
              <div className="fleet-media">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3e/TATA_Tigor_at_Shillong_Peak_View.jpg" alt="Tata Tigor EV" loading="lazy" />
              </div>
              <h4>Tata Tigor EV</h4>
              <p>Reliable compact sedan for daily employee transport — proven performance on city routes.</p>
            </div>
            <div className="fleet-card fade-up fade-up-d2">
              <div className="fleet-media">
                <img src="https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=600&q=80" alt="MG Comet EV" loading="lazy" />
              </div>
              <h4>MG Comet EV</h4>
              <p>Agile and compact for hyper-local urban mobility — ideal for last-mile and campus routes.</p>
            </div>
            <div className="fleet-card fade-up fade-up-d3">
              <div className="fleet-media">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d4/2022_Tata_Tiago_EV_IB_XZ%2B_Tech_LR_front_view.png" alt="Tata Tiago EV" loading="lazy" />
              </div>
              <h4>Tata Tiago EV</h4>
              <p>Efficient hatchback for on-demand individual and shared city rides at affordable fares.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: 'var(--section-pad)', background: '#fff' }}>
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Use Cases</div>
            <h2>Designed for every passenger journey</h2>
          </div>
          <div className="usp-grid">
            <div className="usp-card fade-up">
              <div className="usp-badge">01</div>
              <h4>Corporate Employee Transport</h4>
              <p>Scheduled and on-demand shuttle networks for offices, campuses and tech parks powered entirely by clean EVs.</p>
            </div>
            <div className="usp-card fade-up fade-up-d1">
              <div className="usp-badge">02</div>
              <h4>Individual Commutes</h4>
              <p>Reliable daily rides for city commuters — booked on-demand with transparent pay-per-trip pricing.</p>
            </div>
            <div className="usp-card fade-up fade-up-d2">
              <div className="usp-badge">03</div>
              <h4>TAXI Services</h4>
              <p>Electric taxi operations for airport transfers, event transport and point-to-point city travel.</p>
            </div>
            <div className="usp-card fade-up fade-up-d3">
              <div className="usp-badge">04</div>
              <h4>Inter-City Transport</h4>
              <p>Clean, comfortable long-distance electric rides between cities for both individual and corporate travelers.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="cta-section">
        <div className="container">
          <div className="cta-content fade-up">
            <h2>Ready to electrify your commute?</h2>
            <p>Partner with GenZ Commute for smart, sustainable employee and individual transport.</p>
            <div className="cta-buttons">
              <Link to="/quotation" className="btn btn-primary">Get Quote</Link>
              <Link to="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default GenZCommute
