import Head from 'next/head'
import Navbar from '../components/Navbar'
import Link from 'next/link'

export default function FBM() {
  return (
    <>
      <Head>
        <title>Amazon FBM Support Solutions - PrimeFlow3pl</title>
        <meta name="description" content="Complete Amazon FBM support services including order processing, shipping, and customer service." />
      </Head>

      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Amazon FBM <span className="highlight">Support Solutions</span></h1>
            <p>Complete support for Amazon sellers with FBM (Fulfilled by Merchant). Reliable order processing, shipping, and customer service.</p>
            <p className="hero-subheading">Focus on growing your business while we handle your FBM operations.</p>
            
            <div className="hero-buttons">
              <Link href="#services" className="btn-primary">Our Services</Link>
              <Link href="/#contact" className="btn-secondary">Get a Quote</Link>
            </div>
          </div>
          
          <div className="hero-image">
            <img src="/images/features/Amazon FBM Support Solutions.png" alt="Amazon FBM Support" />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="section-title">
            <h2>FBM Services</h2>
            <p>Comprehensive support for your FBM operations</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Rapid Order Processing</h3>
              <p>Fast and accurate order processing to ensure quick shipment to your customers.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📦</div>
              <h3>Professional Packaging</h3>
              <p>Secure and attractive packaging that protects your products and enhances customer experience.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>Real-time Tracking</h3>
              <p>Complete tracking visibility for you and your customers throughout the delivery process.</p>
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
