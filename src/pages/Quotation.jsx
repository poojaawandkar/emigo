import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

const FORMSPREE_QUOTE_ID = 'YOUR_QUOTE_FORM_ID'

const emptyForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  serviceType: '',
  requirementType: '',
  fleetSize: '',
  city: '',
  message: '',
}

function Quotation() {
  usePageMeta({
    title: 'Get a Mobility Quote',
    description: 'Request a custom EV mobility quote from EmiGO. Tell us your fleet size, city, and service type — we\'ll come back with a tailored, zero-CAPEX proposal.',
    path: '/quotation',
  })
  const [formData, setFormData] = useState(emptyForm)
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_QUOTE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus('success')
        setFormData(emptyForm)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }

    setTimeout(() => setStatus(''), 5000)
  }

  return (
    <>
      <section id="quotation-hero">
        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1800&q=80')" }}></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">Get Started</div>
            <h1 className="hero-title">
              Get Your Mobility<br />
              <em>Quote</em>
            </h1>
            <p className="hero-sub">
              Tell us about your transportation needs and we'll provide a custom solution tailored to your business.
            </p>
          </div>
        </div>
      </section>

      <section id="quotation-form">
        <div className="container">
          <div className="form-wrapper fade-up">
            <div className="form-header">
              <h2>Request Your Quote</h2>
              <p>Fill in your details and we'll get back to you with a customized proposal</p>
            </div>

            <form onSubmit={handleSubmit} className="quotation-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company">Company Name *</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    placeholder="Your company"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="serviceType">Service Type *</label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="genz">GenZ Commute - Passenger Transport</option>
                    <option value="swift">Swift Links - Micro Mobility</option>
                    <option value="thouzen">ThouZen Transits - Bus Fleet</option>
                    <option value="mega">MegaMotion Fleet - Heavy Logistics</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="requirementType">Requirement Type *</label>
                  <select
                    id="requirementType"
                    name="requirementType"
                    value={formData.requirementType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select type</option>
                    <option value="standard">Standard Solution</option>
                    <option value="custom">Custom Enterprise Solution</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fleetSize">Fleet Size / Vehicle Count *</label>
                  <input
                    type="text"
                    id="fleetSize"
                    name="fleetSize"
                    value={formData.fleetSize}
                    onChange={handleChange}
                    required
                    placeholder="e.g., 50 vehicles"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="city">City / Location *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="Pune, Maharashtra"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message / Additional Requirements</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your mobility needs..."
                  rows="4"
                />
              </div>

              <button type="submit" className="form-submit" disabled={status === 'sending'}>
                {status === 'sending' && 'Sending…'}
                {status === 'success' && '✓ Quote Request Sent!'}
                {status === 'error' && '✗ Failed — please try again'}
                {!status && 'Request Quote →'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section id="custom-pricing">
        <div className="container">
          <div className="custom-pricing-content fade-up">
            <h2>Need Custom Pricing?</h2>
            <p>For negotiations and custom enterprise solutions, our team is ready to discuss your unique requirements.</p>
            <div className="custom-pricing-actions">
              <a href="tel:+919511819044" className="btn btn-primary">
                Call Now: +91-9511819044
              </a>
              <Link to="/contact" className="btn btn-outline">
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Quotation
