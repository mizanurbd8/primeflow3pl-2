import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <h3>PrimeFlow3pl</h3>
            <p>Your trusted partner in third-party logistics. We streamline your supply chain with expert FBA prep, storage, and worldwide delivery services.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/fba-prep">Services</Link></li>
              <li><Link href="/payment">Pricing</Link></li>
              <li><Link href="#contact">Contact Us</Link></li>
              <li><Link href="/payment">Payment Info</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h4>Our Services</h4>
            <ul>
              <li><Link href="/fba-prep">Amazon FBA Prep</Link></li>
              <li><Link href="/fbm">Amazon FBM</Link></li>
              <li><Link href="/storage">Storage & Warehousing</Link></li>
              <li><Link href="/delivery">Global Delivery</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-info">
              <div className="contact-item">
                <strong>Email:</strong>
                <Link href="mailto:primeflow3pl@gmail.com">primeflow3pl@gmail.com</Link>
              </div>
              <div className="contact-item">
                <strong>WhatsApp:</strong>
                <Link href="https://wa.me/8801784483787">WhatsApp: +880 1784-483787</Link>
              </div>
              <div className="contact-item">
                <strong>🇺🇸 US Warehouse/Office:</strong>
                <p>8926, 168 place, Queens, NY, United States, 11432</p>
              </div>
              <div className="contact-item">
                <strong>🇧🇩 Dhaka Office:</strong>
                <p>House 85, Pallabi, B Block, Dhaka</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; 2026 PrimeFlow3pl. All rights reserved. | 
            <Link href="/privacy">Privacy Policy</Link> | 
            <Link href="/terms">Terms of Service</Link>
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%);
          color: white;
          padding: 3rem 0 1rem;
          margin-top: 4rem;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .footer-section h3 {
          color: #fbbf24;
          margin-bottom: 1rem;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .footer-section h4 {
          color: #fbbf24;
          margin-bottom: 1rem;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .footer-section p {
          line-height: 1.6;
          color: #e5e7eb;
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
        }

        .footer-section ul li {
          margin-bottom: 0.5rem;
        }

        .footer-section ul li a {
          color: #e5e7eb;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-section ul li a:hover {
          color: #fbbf24;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .contact-item strong {
          color: #fbbf24;
        }

        .contact-item a {
          color: #e5e7eb;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .contact-item a:hover {
          color: #fbbf24;
        }

        .contact-item p {
          margin: 0;
          color: #e5e7eb;
          line-height: 1.4;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          padding-top: 1.5rem;
          text-align: center;
        }

        .footer-bottom p {
          margin: 0;
          color: #e5e7eb;
        }

        .footer-bottom a {
          color: #e5e7eb;
          text-decoration: none;
          margin: 0 0.5rem;
          transition: color 0.3s ease;
        }

        .footer-bottom a:hover {
          color: #fbbf24;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .footer {
            padding: 2rem 0 1rem;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer
