import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/solutions', label: 'Solutions' },
]

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(!isHome)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showServicesDropdown, setShowServicesDropdown] = useState(false)

  useEffect(() => {
    if (!isHome) {
      setScrolled(true)
      return
    }
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    setMobileMenuOpen(false)
    setShowServicesDropdown(false)
  }, [location.pathname])

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="container nav-inner">
        <NavLink to="/" end className="nav-logo">
          EmiGO<span>.</span>
        </NavLink>
        <button
          className="nav-mobile-toggle"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`nav-menu-panel ${mobileMenuOpen ? 'open' : ''}`}>
          <ul id="primary-navigation" className="nav-links">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-dropdown">
              <button
                className="nav-dropdown-toggle"
                type="button"
                onMouseEnter={() => setShowServicesDropdown(true)}
                onMouseLeave={() => setShowServicesDropdown(false)}
                onClick={() => setShowServicesDropdown(!showServicesDropdown)}
              >
                Services
              </button>
              <ul
                className={`dropdown-menu ${showServicesDropdown ? 'visible' : ''}`}
                onMouseEnter={() => setShowServicesDropdown(true)}
                onMouseLeave={() => setShowServicesDropdown(false)}
              >
                <li><NavLink to="/services" onClick={() => setMobileMenuOpen(false)}>All Services</NavLink></li>
                <li><NavLink to="/services/genz-commute" onClick={() => setMobileMenuOpen(false)}>GenZ Commute</NavLink></li>
                <li><NavLink to="/services/swift-links" onClick={() => setMobileMenuOpen(false)}>Swift Links</NavLink></li>
                <li><NavLink to="/services/thouzen-transits" onClick={() => setMobileMenuOpen(false)}>ThouZen Transits</NavLink></li>
                <li><NavLink to="/services/megamotion-fleet" onClick={() => setMobileMenuOpen(false)}>MegaMotion Fleet</NavLink></li>
              </ul>
            </li>
            <li>
              <NavLink to="/quotation" className="nav-cta" onClick={() => setMobileMenuOpen(false)}>
                Get Quote
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav-cta" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
