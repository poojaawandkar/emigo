import { useState } from 'react'
import { usePageMeta } from '../hooks/usePageMeta'

const FORMSPREE_CONTACT_ID = 'YOUR_CONTACT_FORM_ID'

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  inquiry: 'Corporate Employee Transport',
  message: '',
}

function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description: 'Get in touch with GenZen EmiGO Mobility. Reach us by phone, email, or visit our Pune office. We\'re ready to discuss your electric mobility needs.',
    path: '/contact',
  })
  const [formData, setFormData] = useState(emptyForm)
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_CONTACT_ID}`, {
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
    <section id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info fade-up">
            <div className="section-label">Get In Touch</div>
            <h2>Let's discuss the next steps</h2>
            <p>
              Ready to reimagine mobility for your business or city? We'd love to hear from you.
            </p>
            <div className="contact-item">
              <div className="ci-icon">📞</div>
              <div className="ci-text">
                <strong>Phone</strong>
                <span>+91-9511819044 (Tejsingh)</span>
              </div>
            </div>
            <div className="contact-item">
              <div className="ci-icon">✉️</div>
              <div className="ci-text">
                <strong>Email</strong>
                <a href="mailto:hello@emigomobility.in">hello@emigomobility.in</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="ci-icon">📍</div>
              <div className="ci-text">
                <strong>Pune Office</strong>
                <span>'SNEH LILA', AFC Corp, 1st Floor, 1237, Apte Road, Shivajinagar, Opp. Hotel Shreyas, Pune – 411 004, Maharashtra, India.</span>
              </div>
            </div>
          </div>
          <form className="contact-form fade-up fade-up-d2" onSubmit={handleSubmit}>
            <h3>Send us a message</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Your first name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Your last name"
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="inquiry">Inquiry Type</label>
              <select
                id="inquiry"
                name="inquiry"
                value={formData.inquiry}
                onChange={handleChange}
              >
                <option>Corporate Employee Transport</option>
                <option>Individual Commute</option>
                <option>Fleet Partnership</option>
                <option>Investment Inquiry</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your mobility requirements..."
              />
            </div>
            <button className="form-submit" type="submit" disabled={status === 'sending'}>
              {status === 'sending' && 'Sending…'}
              {status === 'success' && '✓ Message Sent!'}
              {status === 'error' && '✗ Failed — please try again'}
              {!status && 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
