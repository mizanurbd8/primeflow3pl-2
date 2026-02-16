import Head from 'next/head'
import Navbar from '../components/Navbar'
import Link from 'next/link'

export default function Storage() {
  return (
    <>
      <Head>
        <title>Secure Storage & Warehousing - PrimeFlow3pl</title>
        <meta name="description" content="State-of-the-art warehouse facilities with climate control, 24/7 security, and inventory management." />
      </Head>

      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Secure Storage & <span className="highlight">Warehousing</span></h1>
            <p>State-of-the-art warehouse facilities for all your storage needs with climate control, 24/7 security, and advanced inventory management.</p>
            <p className="hero-subheading">Flexible storage solutions that scale with your business.</p>
            
            <div className="hero-buttons">
              <Link href="#features" className="btn-primary">Our Features</Link>
              <Link href="/#contact" className="btn-secondary">Get a Quote</Link>
            </div>
          </div>
          
          <div className="hero-image">
            <img src="/images/features/Secure-Storage.jpg" alt="Secure Warehousing" />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="section-title">
            <h2>Storage Features</h2>
            <p>Advanced warehousing solutions for your inventory</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌡️</div>
              <h3>Climate-Controlled Storage</h3>
              <p>Temperature and humidity controlled environments to protect your sensitive products.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>24/7 Security Monitoring</h3>
              <p>Advanced security systems with CCTV monitoring and controlled access to ensure your inventory is safe.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Inventory Management System</h3>
              <p>Real-time inventory tracking and management with detailed reporting and analytics.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .highlight { color: var(--primary-color); }
        .hero-subheading { font-size: 1.1rem; color: var(--text-muted); margin-bottom: 2rem; }
        .hero-image img { max-width: 100%; height: auto; border-radius: 15px; box-shadow: var(--shadow-xl); }
        .btn-primary, .btn-secondary { display: inline-block; padding: 0.75rem 2rem; border-radius: 30px; text-decoration: none; font-family: var(--font-primary); font-weight: 600; transition: all 0.3s ease; margin-top: 1rem; }
        .btn-primary { background: var(--primary-color); color: white; }
        .btn-primary:hover { background: var(--primary-dark); transform: translateY(-2px); }
        .btn-secondary { background: transparent; color: var(--primary-color); border: 2px solid var(--primary-color); }
        .btn-secondary:hover { background: var(--primary-color); color: white; }
      `}</style>
    </>
  )
}
