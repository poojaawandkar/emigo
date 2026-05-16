import { usePageMeta } from '../hooks/usePageMeta'

function Privacy() {
  usePageMeta({
    title: 'Privacy Policy',
    description: 'GenZen EmiGO Mobility\'s privacy policy — how we collect, use, and protect your personal data in compliance with India\'s DPDPA 2023.',
    path: '/privacy',
  })
  return (
    <section id="privacy" style={{ padding: 'var(--section-pad)' }}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <div className="section-label">Legal</div>
        <h1 style={{ marginBottom: '12px' }}>Privacy Policy</h1>
        <p style={{ marginBottom: '40px', color: 'var(--muted)' }}>
          Last updated: May 2025
        </p>

        <h3>1. Who We Are</h3>
        <p>
          GenZen EmiGO Mobility Pvt. Ltd. ("EmiGO", "we", "our") is an eMobility as a Service
          company registered in India. Our registered office is at 'SNEH LILA', AFC Corp, 1st Floor,
          1237, Apte Road, Shivajinagar, Pune – 411 004, Maharashtra, India.
        </p>

        <h3>2. Information We Collect</h3>
        <p>
          We collect information you provide directly when you fill out our contact or quotation
          forms: your name, email address, phone number, company name, and the details of your
          inquiry. We do not collect payment information on this website.
        </p>

        <h3>3. How We Use Your Information</h3>
        <p>
          We use the information you submit solely to respond to your inquiry, prepare a mobility
          quote, or follow up on a partnership request. We do not sell, trade, or share your
          personal data with third parties for marketing purposes.
        </p>

        <h3>4. Data Storage</h3>
        <p>
          Form submissions are processed through Formspree (formspree.io), a third-party form
          service. Their privacy policy governs how submitted data is handled during transmission.
          We store received inquiries securely for a period of up to 24 months.
        </p>

        <h3>5. Your Rights (DPDPA 2023)</h3>
        <p>
          Under India's Digital Personal Data Protection Act 2023, you have the right to access,
          correct, or request erasure of your personal data. To exercise these rights, contact us
          at <a href="mailto:hello@emigomobility.in">hello@emigomobility.in</a>.
        </p>

        <h3>6. Cookies</h3>
        <p>
          This website does not use tracking cookies or third-party analytics at this time.
        </p>

        <h3>7. Changes to This Policy</h3>
        <p>
          We may update this policy as our services evolve. Any material changes will be posted on
          this page with a revised date.
        </p>

        <h3>8. Contact</h3>
        <p>
          For any privacy-related questions, write to us at{' '}
          <a href="mailto:hello@emigomobility.in">hello@emigomobility.in</a> or call{' '}
          <a href="tel:+919511819044">+91-9511819044</a>.
        </p>
      </div>
    </section>
  )
}

export default Privacy
