import Head from 'next/head'
import Navbar from '../components/Navbar'
import Link from 'next/link'

export default function FBAPrep() {
  return (
    <>
      <Head>
        <title>Amazon FBA Prep Services - PrimeFlow3pl</title>
        <meta name="description" content="Professional Amazon FBA prep services. Fast, compliant, and reliable preparation for your FBA shipments." />
      </Head>

      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Amazon FBA Prep <span className="highlight">Excellence</span></h1>
            <p>Professional FBA preparation services that ensure your products meet Amazon's strict requirements and reach fulfillment centers quickly and efficiently.</p>
            <p className="hero-subheading">Save time, avoid rejections, and get your products listed faster with our expert FBA prep services.</p>
            
            <div className="hero-buttons">
              <Link href="#services" className="btn-primary">Our Services</Link>
              <Link href="#pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
          
          <div className="hero-image">
            <img src="/images/features/Amazon FBA Prep Excellence.png" alt="Amazon FBA Prep Services" />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="features" id="services">
        <div className="features-container">
          <div className="section-title">
            <h2>Comprehensive FBA Prep Services</h2>
            <p>Everything you need to get your products ready for Amazon fulfillment</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                🏷️
              </div>
              <h3>Amazon-Compliant Labeling</h3>
              <p>Professional labeling that meets all Amazon requirements including FNSKU labels, shipping labels, and warning labels.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                📦
              </div>
              <h3>Secure Packaging Solutions</h3>
              <p>Expert packaging to protect your products during transit and ensure they arrive in perfect condition at Amazon warehouses.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                🎯
              </div>
              <h3>Custom Bundling & Kitting</h3>
              <p>Create product bundles and multi-packs that comply with Amazon's bundling policies and help increase your sales.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                🔍
              </div>
              <h3>Quality Inspection</h3>
              <p>Thorough inspection of your products to ensure they meet quality standards before sending to Amazon.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                📋
              </div>
              <h3>Inventory Management</h3>
              <p>Track your inventory levels and receive real-time updates on your FBA prep status.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                🚀
              </div>
              <h3>Fast Turnaround</h3>
              <p>Quick processing times to get your products to Amazon warehouses and available for sale as fast as possible.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="features">
        <div className="features-container">
          <div className="section-title">
            <h2>Our FBA Prep Process</h2>
            <p>Simple, streamlined, and efficient</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                1️⃣
              </div>
              <h3>Receive Your Inventory</h3>
              <p>We receive your shipment at our warehouse and log all items into our inventory system.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                2️⃣
              </div>
              <h3>Inspect & Count</h3>
              <p>Our team inspects products for quality and accuracy, then counts and verifies quantities.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                3️⃣
              </div>
              <h3>Prep & Label</h3>
              <p>We apply all required labels, package products according to Amazon guidelines, and prepare shipments.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                4️⃣
              </div>
              <h3>Ship to Amazon</h3>
              <p>We create and ship your FBA shipments to Amazon warehouses with full tracking and documentation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="features" id="pricing">
        <div className="features-container">
          <div className="section-title">
            <h2>Transparent Pricing</h2>
            <p>No hidden fees - just straightforward pricing</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                💰
              </div>
              <h3>Basic Prep</h3>
              <p><strong>$1.50 per unit</strong></p>
              <ul>
                <li>Label application</li>
                <li>Basic packaging</li>
                <li>Quality check</li>
                <li>Standard processing</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                ⭐
              </div>
              <h3>Premium Prep</h3>
              <p><strong>$2.50 per unit</strong></p>
              <ul>
                <li>Everything in Basic</li>
                <li>Bundling services</li>
                <li>Custom packaging</li>
                <li>Priority processing</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                🏆
              </div>
              <h3>Enterprise Prep</h3>
              <p><strong>Custom pricing</strong></p>
              <ul>
                <li>Everything in Premium</li>
                <li>Dedicated account manager</li>
                <li>Custom solutions</li>
                <li>Volume discounts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="features">
        <div className="features-container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h2>Ready to Streamline Your FBA Prep?</h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
              Let our experts handle your FBA preparation so you can focus on growing your Amazon business.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/payment" className="btn-primary">Get Started</Link>
              <Link href="/#contact" className="btn-secondary">Contact Us</Link>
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
        
        .feature-card p strong {
          color: var(--primary-color);
          font-size: 1.2rem;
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
