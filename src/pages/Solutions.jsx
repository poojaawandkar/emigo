import { usePageMeta } from '../hooks/usePageMeta'

function Solutions() {
  usePageMeta({
    title: 'EV Adoption Solutions',
    description: 'EmiGO eliminates the three biggest barriers to EV fleet adoption — high CAPEX, lack of charging infrastructure, and complex fleet replacement — with a zero-ownership eMaaS model.',
    path: '/solutions',
  })
  return (
    <section id="problem">
      <div className="container">
        <div className="section-header fade-up">
          <div className="section-label">Problem → Solution</div>
          <h2>We solve the real barriers to EV adoption</h2>
          <p>
            Three critical challenges prevent fleet electrification. EmiGO eliminates every one of them.
          </p>
        </div>
        <div className="ps-grid">
          <div>
            <div className="ps-col-label problem">The Challenges</div>
            <div className="ps-item fade-up">
              <div className="ps-icon prob">⚡</div>
              <div className="ps-item-content">
                <h4>High Capital Expenditure</h4>
                <p>
                  Purchasing and maintaining EV fleets requires enormous upfront investment — a barrier most businesses cannot overcome.
                </p>
              </div>
            </div>
            <div className="ps-item fade-up fade-up-d1">
              <div className="ps-icon prob">🔌</div>
              <div className="ps-item-content">
                <h4>Lack of Adequate Infrastructure</h4>
                <p>
                  Inadequate charging networks and service points make EV operations unreliable for daily fleet use.
                </p>
              </div>
            </div>
            <div className="ps-item fade-up fade-up-d2">
              <div className="ps-icon prob">🚗</div>
              <div className="ps-item-content">
                <h4>Conventional Fleet Replacement</h4>
                <p>
                  Transitioning from ICE fleets to EVs requires complex logistics, retraining and significant ownership burden.
                </p>
              </div>
            </div>
          </div>
          <div className="ps-divider">
            <div className="ps-divider-line"></div>
            <div className="ps-vs">VS</div>
            <div className="ps-divider-line"></div>
          </div>
          <div>
            <div className="ps-col-label solution">EmiGO Solutions</div>
            <div className="ps-item fade-up">
              <div className="ps-icon sol">✅</div>
              <div className="ps-item-content">
                <h4>Zero CAPEX — Pay-per-Trip</h4>
                <p>
                  No upfront investment required. Our eMaaS model means you pay only for the trips you take — affordable and scalable.
                </p>
              </div>
            </div>
            <div className="ps-item fade-up fade-up-d1">
              <div className="ps-icon sol">🏗️</div>
              <div className="ps-item-content">
                <h4>Setting Up Adequate INFRA</h4>
                <p>
                  EmiGO proactively builds and manages the charging infrastructure needed to keep your fleet running without interruption.
                </p>
              </div>
            </div>
            <div className="ps-item fade-up fade-up-d2">
              <div className="ps-icon sol">🤝</div>
              <div className="ps-item-content">
                <h4>No Ownership Required</h4>
                <p>
                  Fleet available on-demand. No ownership, no maintenance burden — just clean, reliable electric mobility when you need it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Solutions
