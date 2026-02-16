import Head from 'next/head'
import Navbar from '../components/Navbar'
import Link from 'next/link'

export default function Payment() {
  return (
    <>
      <Head>
        <title>Get a Quote - PrimeFlow3pl</title>
        <meta name="description" content="Request a custom quote for your 3PL logistics needs. Fast response and competitive pricing." />
      </Head>

      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Get a <span className="highlight">Custom Quote</span></h1>
            <p>Tell us about your logistics needs and we'll provide you with a competitive quote tailored to your business requirements.</p>
            <p className="hero-subheading">Fast response time and transparent pricing.</p>
          </div>
          
          <div className="hero-image">
            <img src="/images/features/Transparent-Pricing.jpg" alt="Transparent Pricing" />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="section-title">
            <h2>Request Your Quote</h2>
            <p>Fill in your details and we'll get back to you within 24 hours</p>
          </div>
          
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <form style={{ background: 'white', padding: '2rem', borderRadius: '15px', boxShadow: 'var(--shadow-lg)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--dark-color)' }}>Company Name</label>
                <input type="text" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem' }} placeholder="Your company name" />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--dark-color)' }}>Contact Name</label>
                <input type="text" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem' }} placeholder="Your name" />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--dark-color)' }}>Email</label>
                <input type="email" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem' }} placeholder="your@email.com" />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--dark-color)' }}>Phone</label>
                <input type="tel" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem' }} placeholder="Your phone number" />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--dark-color)' }}>Services Needed</label>
                <select style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem' }}>
                  <option>Select services</option>
                  <option>FBA Prep</option>
                  <option>FBM Support</option>
                  <option>Storage & Warehousing</option>
                  <option>Delivery Services</option>
                  <option>Multiple Services</option>
                </select>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--dark-color)' }}>Monthly Volume</label>
                <input type="text" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem' }} placeholder="Estimated monthly units/orders" />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--dark-color)' }}>Additional Details</label>
                <textarea style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem', minHeight: '120px' }} placeholder="Tell us more about your requirements..."></textarea>
              </div>
              
              <button type="submit" style={{ width: '100%', padding: '1rem', background: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease' }}>
                Submit Quote Request
              </button>
            </form>
          </div>
        </div>
      </section>

      <style jsx>{`
        .highlight { color: var(--primary-color); }
        .hero-subheading { font-size: 1.1rem; color: var(--text-muted); margin-bottom: 2rem; }
        .hero-image img { max-width: 100%; height: auto; border-radius: 15px; box-shadow: var(--shadow-xl); }
        
        button:hover {
          background: var(--primary-dark) !important;
          transform: translateY(-2px);
        }
        
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
        }
      `}</style>
    </>
  )
}
