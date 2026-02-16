import { useState } from 'react'
import Link from 'next/link'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="logo">
          PrimeFlow3pl
        </Link>
        
        {/* Mobile Menu Toggle */}
        <div className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        
        {/* Navigation Menu */}
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/fba-prep">FBA Prep</Link></li>
          <li><Link href="/fbm">FBM</Link></li>
          <li><Link href="/storage">Storage</Link></li>
          <li><Link href="/delivery">Delivery</Link></li>
          <li><Link href="/payment">Payment</Link></li>
          <li><Link href="#contact" className="cta-button">Get a Quote</Link></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
