import Head from 'next/head'
import Navbar from '../components/Navbar'
import Link from 'next/link'

export default function Delivery() {
  return (
    <>
      <Head>
        <title>Smart Delivery & Carton Management - PrimeFlow3pl</title>
        <meta name="description" content="Efficient delivery services with real-time tracking, carton optimization, and nationwide delivery network." />
      </Head>

      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Smart Delivery & <span className="highlight">Carton Management</span></h1>
            <p>Efficient delivery services with real-time tracking, carton optimization, and nationwide delivery network for fast and reliable shipping.</p>
            <p className="hero-subheading">Optimize your shipping costs and delivery times with our smart logistics solutions.</p>
            
            <div className="hero-buttons">
              <Link href="#services" className="btn-primary">Delivery Services</Link>
              <Link href="/#contact" className="btn-secondary">Get a Quote</Link>
            </div>
          </div>
          
          <div className="hero-image">
            <img src="/images/features/Smart Delivery & Carton Management.png" alt="Smart Delivery Services" />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="section-title">
            <h2>Delivery Services</h2>
            <p>Comprehensive delivery solutions for your business</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Nationwide Delivery Network</h3>
              <p>Extensive delivery network covering all major cities and regions with reliable service.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Real-time Package Tracking</h3>
              <p>Complete visibility of your shipments with real-time tracking updates for you and your customers.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📦</div>
              <h3>Carton Optimization</h3>
              <p>Smart carton selection and optimization to reduce shipping costs and improve efficiency.</p>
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
