import { Link } from 'react-router-dom'
import { useState } from 'react'
import { usePageMeta } from '../hooks/usePageMeta'

function Services() {
  usePageMeta({
    title: 'Our Mobility Solutions',
    description: 'Explore EmiGO\'s four EV mobility verticals — GenZ Commute, Swift Links, ThouZen Transits, and MegaMotion Fleet. Smart, sustainable transport for every segment.',
    path: '/services',
  })
  const [activeFilter, setActiveFilter] = useState('all')

  const verticals = [
    {
      id: 'genz',
      title: 'GenZ Commute',
      tag: 'Passenger',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80',
      description: 'Smart rides for savvy minds. Intra-city and inter-city passenger transport including employee shuttles and taxi services via 4-wheelers.',
      path: '/services/genz-commute'
    },
    {
      id: 'swift',
      title: 'Swift Links',
      tag: 'Micro Mobility',
      image: 'https://images.unsplash.com/photo-1606229365485-93a3b8ee0385?w=600&q=80',
      description: 'Hyper-local first-mile and last-mile connectivity through electric 2 and 3-wheelers, bridging the gap between transit hubs and destinations.',
      path: '/services/swift-links'
    },
    {
      id: 'thouzen',
      title: 'ThouZen Transits',
      tag: 'Bus Fleet',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80',
      description: 'Balanced journeys and reliable deliveries via 4 and 6-wheeler electric buses for public, corporate and goods transportation.',
      path: '/services/thouzen-transits'
    },
    {
      id: 'mega',
      title: 'MegaMotion Fleet',
      tag: 'Fleet',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80',
      description: 'Empowering large-scale fleets and driving the future of inter-city goods transport with 6+ wheeler electric commercial vehicles.',
      path: '/services/megamotion-fleet'
    }
  ]

  const filteredVerticals = activeFilter === 'all' ? verticals : verticals.filter(v => v.id === activeFilter)

  return (
    <>
      <section className="services-hero">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-label">Services</div>
            <h1>Our Mobility Solutions</h1>
            <p>Smart, sustainable, and scalable transport solutions for every segment</p>
          </div>
        </div>
      </section>

      <section className="services-filter">
        <div className="container">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-tab ${activeFilter === 'genz' ? 'active' : ''}`}
              onClick={() => setActiveFilter('genz')}
            >
              GenZ
            </button>
            <button 
              className={`filter-tab ${activeFilter === 'swift' ? 'active' : ''}`}
              onClick={() => setActiveFilter('swift')}
            >
              Swift
            </button>
            <button 
              className={`filter-tab ${activeFilter === 'thouzen' ? 'active' : ''}`}
              onClick={() => setActiveFilter('thouzen')}
            >
              ThouZen
            </button>
            <button 
              className={`filter-tab ${activeFilter === 'mega' ? 'active' : ''}`}
              onClick={() => setActiveFilter('mega')}
            >
              MegaMotion
            </button>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="container">
          <div className="services-grid">
            {filteredVerticals.map((vertical, idx) => (
              <Link key={vertical.id} to={vertical.path} className={`service-card fade-up fade-up-d${idx + 1}`}>
                <div className="card-img">
                  <img src={vertical.image} alt={vertical.title} loading="lazy" />
                  <span className="card-tag">{vertical.tag}</span>
                </div>
                <div className="card-body">
                  <h4>{vertical.title}</h4>
                  <p>{vertical.description}</p>
                  <div className="card-arrow">Learn more →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
