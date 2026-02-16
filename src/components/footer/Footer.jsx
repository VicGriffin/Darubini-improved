import React, { useState } from 'react'
import './footer.css'

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  const socialLinks = [
    { icon: '🔗', label: 'Website', href: '#' },
    { icon: '👥', label: 'Facebook', href: '#' },
    { icon: '🐦', label: 'Twitter', href: '#' },
    { icon: '📸', label: 'Instagram', href: '#' },
    { icon: '💼', label: 'LinkedIn', href: '#' },
  ]

  return (
    <>
    <footer>
      <div className="footer-content">
        {/* About Section */}
        <div className="footer-section footer-about">
          <h3>Darubini ya Afya</h3>
          <p>At Darubini ya Afya, we enhance community health in Kenya through education, prevention, and accessible, quality healthcare.</p>
        </div>

        {/* Newsletter Section */}
        <div className="footer-section footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Subscribe to our newsletter for health tips and program updates</p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn">
              {subscribed ? '✓ Subscribed' : 'Subscribe'}
            </button>
          </form>
          {subscribed && <p className="subscribe-success">Thank you for subscribing!</p>}
        </div>

        {/* Social Links */}
        <div className="footer-section footer-social">
          <h3>Connect With Us</h3>
          <div className="social-links">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="social-link"
                title={link.label}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <p className='footer-para'></p>
    </footer>
    </>
  )
}

export default Footer
