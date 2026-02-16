import Head from 'next/head'
import Navbar from '../components/Navbar'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>PrimeFlow3pl - Streamline Your Supply Chain</title>
        <meta name="description" content="PrimeFlow3pl - Expert FBA Prep, Storage, and Worldwide Delivery Services" />
      </Head>

      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Seamless Amazon FBA, FBM & <span className="highlight">3PL Solutions</span></h1>
            <p>We provide end-to-end support for Amazon sellers, including FBA prep, FBM fulfillment, carton handling, delivery, 3PL services, and warehouse management.</p>
            <p className="hero-subheading">Save time, reduce costs, and scale confidently with PrimeFlow3pl.</p>
            
            <div className="hero-buttons">
              <Link href="#services" className="btn-primary">Our Services</Link>
              <Link href="#contact" className="btn-secondary">Get a Quote</Link>
            </div>
          </div>
          
          <div className="hero-image">
            <img src="/images/features/hero-amazon.jpg" alt="PrimeFlow3pl Logistics Services" />
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW SECTION */}
      <section className="features" id="services">
        <div className="features-container">
          <div className="section-title">
            <h2>Our Core Services</h2>
            <p>Comprehensive 3PL solutions tailored to your business needs</p>
          </div>
          
          <div className="features-grid">
            {/* Service 1: FBA Prep */}
            <div className="feature-card">
              <div className="feature-icon">
                📦
              </div>
              <h3>Amazon FBA Prep Excellence</h3>
              <p>Expert FBA prep services for Amazon sellers. Fast, reliable, and compliant.</p>
              <ul>
                <li>Amazon-compliant labeling</li>
                <li>Secure packaging solutions</li>
                <li>Custom bundling & kitting</li>
                <li>Quality inspection</li>
              </ul>
              <Link href="/fba-prep" className="btn-primary">Explore FBA Prep</Link>
            </div>
            
            {/* Service 2: FBM Support */}
            <div className="feature-card">
              <div className="feature-icon">
                🚚
              </div>
              <h3>Amazon FBM Support Solutions</h3>
              <p>Complete support for Amazon sellers. Reliable order processing, shipping.</p>
              <ul>
                <li>Rapid order processing</li>
                <li>Real-time shipping & tracking</li>
                <li>Professional customer service</li>
                <li>Efficient returns management</li>
              </ul>
              <Link href="/fbm" className="btn-primary">Discover FBM Support</Link>
            </div>
            
            {/* Service 3: Storage */}
            <div className="feature-card">
              <div className="feature-icon">
                🏭
              </div>
              <h3>Secure Storage & Warehousing</h3>
              <p>State-of-the-art warehouse facilities for all your storage needs.</p>
              <ul>
                <li>Climate-controlled storage</li>
                <li>24/7 security monitoring</li>
                <li>Inventory management system</li>
                <li>Flexible storage solutions</li>
              </ul>
              <Link href="/storage" className="btn-primary">View Storage Options</Link>
            </div>
            
            {/* Service 4: Delivery */}
            <div className="feature-card">
              <div className="feature-icon">
                📬
              </div>
              <h3>Smart Delivery & Carton Management</h3>
              <p>Efficient delivery services with real-time tracking and management.</p>
              <ul>
                <li>Nationwide delivery network</li>
                <li>Real-time package tracking</li>
                <li>Carton optimization</li>
                <li>Express delivery options</li>
              </ul>
              <Link href="/delivery" className="btn-primary">Learn About Delivery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* HERO FEATURES SECTION */}
      <section className="features">
        <div className="features-container">
          <div className="section-title">
            <h2>Why Choose PrimeFlow3pl?</h2>
            <p>Trusted by Amazon sellers nationwide</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                ⚡
              </div>
              <h3>Fast Shipping</h3>
              <p>1-5 day delivery across USA</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                ✅
              </div>
              <h3>Quality Assured</h3>
              <p>99.9% accuracy guarantee</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                ⭐
              </div>
              <h3>Expert Service</h3>
              <p>10+ years logistics experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="features" id="contact">
        <div className="features-container">
          <div className="section-title">
            <h2>Get Started Today</h2>
            <p>Contact us for a free consultation and quote</p>
          </div>
          
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
              Ready to streamline your logistics? Get in touch with our team to discuss your specific needs and receive a customized quote.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/payment" className="btn-primary">Request Quote</Link>
              <Link href="mailto:info@primeflow3pl.com" className="btn-secondary">Email Us</Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .highlight {
          color: var(--primary-color);
        }
        
        .hero-subheading {
          font-size: 1.1rem;
          color: var(--text-muted);
          margin-bottom: 2rem;
        }
        
        .hero-image img {
          max-width: 100%;
          height: auto;
          border-radius: 15px;
          box-shadow: var(--shadow-xl);
        }
        
        .feature-card ul {
          list-style: none;
          padding: 0;
          margin: 1rem 0;
        }
        
        .feature-card ul li {
          padding: 0.25rem 0;
          position: relative;
          padding-left: 1.5rem;
        }
        
        .feature-card ul li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--primary-color);
          font-weight: bold;
        }
        
        .btn-primary, .btn-secondary {
          display: inline-block;
          padding: 0.75rem 2rem;
          border-radius: 30px;
          text-decoration: none;
          font-family: var(--font-primary);
          font-weight: 600;
          transition: all 0.3s ease;
          margin-top: 1rem;
        }
        
        .btn-primary {
          background: var(--primary-color);
          color: white;
        }
        
        .btn-primary:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
        }
        
        .btn-secondary {
          background: transparent;
          color: var(--primary-color);
          border: 2px solid var(--primary-color);
        }
        
        .btn-secondary:hover {
          background: var(--primary-color);
          color: white;
        }
      `}</style>
    </>
  )
}
