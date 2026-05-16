import { usePageMeta } from '../hooks/usePageMeta'

function About() {
  usePageMeta({
    title: 'About Us',
    description: 'Learn about GenZen EmiGO Mobility — our eMaaS model, zero CAPEX approach, own charging infrastructure, and the leadership team driving India\'s EV transition.',
    path: '/about',
  })
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-left fade-up">
            <div className="section-label">About EmiGO Mobility</div>
            <h2>Your one-stop destination for eMobility as a Service</h2>
            <p>
              GenZen EmiGO Mobility Pvt. Ltd. is reimagining how India moves — providing eMobility as a Service (eMaaS) to individuals and corporates in both domestic and international markets.
            </p>
            <p>
              We eliminate the high CAPEX barrier with our competitive, affordable pay-per-trip model — giving you access to a fully electric, future-ready fleet without the burden of ownership.
            </p>
            <p>
              A key competitive strength: we operate our <strong>own EV charging infrastructure</strong>. This ensures uninterrupted fleet operations, reduced downtime, and complete control over energy efficiency — with no dependency on third-party charging networks.
            </p>
            <div className="about-tags">
              <span className="tag">eMaaS Model</span>
              <span className="tag">Pay-per-Trip</span>
              <span className="tag">Corporate Solutions</span>
              <span className="tag">Individual Commutes</span>
              <span className="tag">Own Charging Infrastructure</span>
              <span className="tag">Smart Fleet Management</span>
            </div>
          </div>
          <div className="about-right fade-up fade-up-d2">
            <div className="about-img-main">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="Electric vehicle fleet"
                loading="lazy"
              />
            </div>
            <div className="about-card-float">
              <div className="float-num">eMaaS</div>
              <div className="float-text">Mobility delivered as a scalable, clean service</div>
            </div>
          </div>
        </div>
      </div>

      <section id="team">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Our Leadership</div>
            <h2>Meet the team driving change</h2>
            <p>
              Decades of combined experience across automotive, mobility, HR and technology sectors.
            </p>
          </div>
          <div className="team-grid">
            <div className="team-card fade-up">
              <div className="team-img">
                <img
                  src="/tejsingh.jpg"
                  alt="Tejsingh Gaikwad"
                  loading="lazy"
                  style={{ objectPosition: 'center top' }}
                />
              </div>
              <div className="team-body">
                <div className="team-role">Founder & CEO</div>
                <h4>Tejsingh Gaikwad</h4>
                <p>
                  25+ years across automotive and mobility with tech tie-ups with BAE Systems, Daimler, Honda, Fiat and Tata. Engineering from Nagpur University; Executive MBA from IIM Calcutta. Spearheads CleanTech and Sustainable Mobility.
                </p>
              </div>
            </div>
            <div className="team-card fade-up fade-up-d2">
              <div className="team-img">
                <img
                  src="/KHUSHRU.jpg"
                  alt="Khushru Minocherhomji"
                  loading="lazy"
                  style={{ objectPosition: 'center top' }}
                />
              </div>
              <div className="team-body">
                <div className="team-role">Co-Founder</div>
                <h4>Khushru Minocherhomji</h4>
                <p>
                  Nearly 3 decades of leadership across manufacturing, BFSI, and infrastructure sectors. Brings deep corporate network and strategic partnership experience critical to EmiGO's enterprise growth and pan-India expansion.
                </p>
              </div>
            </div>
            <div className="team-card fade-up fade-up-d3">
              <div className="team-img">
                <img
                  src="/MANOHAR.jpeg"
                  alt="Manohar Paralkar"
                  loading="lazy"
                  style={{ objectPosition: 'center top' }}
                />
              </div>
              <div className="team-body">
                <div className="team-role">Chief Strategy — People & Governance</div>
                <h4>Manohar Paralkar</h4>
                <p>
                  HR veteran with 40 years at Tata Motors, retiring as Senior GM (HR & CSR). Post-retirement Consultant Adviser for all greenfield projects. Post-graduate from Tata Institute of Social Sciences. Mentor to startup founders and NGOs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}

export default About
