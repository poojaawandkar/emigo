import { usePageMeta } from '../hooks/usePageMeta'

function Team() {
  usePageMeta({
    title: 'Leadership Team',
    description: 'Meet the founders of GenZen EmiGO Mobility — decades of experience from Tata Motors, IIM Calcutta, BAE Systems, and Daimler driving India\'s EV transition.',
    path: '/team',
  })
  return (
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
  )
}

export default Team
