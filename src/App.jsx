import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './Home'
import About from './pages/About'
import Vision from './pages/Vision'
import Services from './pages/Services'
import Solutions from './pages/Solutions'
import Quotation from './pages/Quotation'
import Contact from './pages/Contact'
import GenZCommute from './pages/GenZCommute'
import SwiftLinks from './pages/SwiftLinks'
import ThouZenTransits from './pages/ThouZenTransits'
import MegaMotionFleet from './pages/MegaMotionFleet'
import Team from './pages/Team'
import Privacy from './pages/Privacy'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vision" element={<Vision />} />
          <Route path="team" element={<Team />} />
          <Route path="services" element={<Services />} />
          <Route path="services/genz-commute" element={<GenZCommute />} />
          <Route path="services/swift-links" element={<SwiftLinks />} />
          <Route path="services/thouzen-transits" element={<ThouZenTransits />} />
          <Route path="services/megamotion-fleet" element={<MegaMotionFleet />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="quotation" element={<Quotation />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
