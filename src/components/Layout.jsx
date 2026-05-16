import { Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import WhatsAppButton from './WhatsAppButton'

function Layout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    const fadeEls = document.querySelectorAll('.fade-up')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 },
    )

    fadeEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">EmiGO<span>.</span></div>
              <div className="footer-tagline">GenZen EmiGO Mobility Pvt. Ltd.</div>
              <p>
                Mobility Reimagined — for a future-ready world. Providing scalable eMaaS and Fleet Electrification as a Service (FEaaS) across India and beyond.
              </p>
            </div>
            <div className="footer-col">
              <h5>Services</h5>
              <ul>
                <li><Link to="/services/genz-commute">GenZ Commute</Link></li>
                <li><Link to="/services/swift-links">Swift Links</Link></li>
                <li><Link to="/services/thouzen-transits">ThouZen Transits</Link></li>
                <li><Link to="/services/megamotion-fleet">MegaMotion Fleet</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Company</h5>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/vision">Vision & Mission</Link></li>
                <li><Link to="/team">Our Team</Link></li>
                <li><Link to="/solutions">Solutions</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <ul>
                <li><a href="tel:+919511819044">+91-9511819044</a></li>
                <li><a href="mailto:hello@emigomobility.in">hello@emigomobility.in</a></li>
                <li><Link to="/contact">Pune, Maharashtra</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 GenZen EmiGO Mobility Pvt. Ltd. &nbsp;|&nbsp; CIN: U29101PN2025PTC242183  &nbsp;|&nbsp; <Link to="/privacy">Privacy Policy</Link></p>
            <div className="social-links">
              <a href="https://www.linkedin.com/company/genzen-emigo-mobility" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
              <a href="https://twitter.com/emigomobility" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">X</a>
              <a href="https://www.facebook.com/emigomobility" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Layout
