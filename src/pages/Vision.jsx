import { usePageMeta } from '../hooks/usePageMeta'

function Vision() {
  usePageMeta({
    title: 'Vision & Mission',
    description: 'EmiGO\'s vision: Building a Greener EARTH through eMaaS and smart infrastructure. Our mission is to drive India\'s transition to a cleaner, smarter mobility future.',
    path: '/vision',
  })
  return (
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
              "Building a Greener EARTH — Bridging Growth & Sustainability through <em>eMaaS</em>, Fleet Electrification as a Service (FEaaS) &amp; Smart Infrastructure."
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
  )
}

export default Vision
