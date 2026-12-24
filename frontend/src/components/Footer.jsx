import React from 'react'
import SocialIcon from './SocialIcon.jsx'
import { contactLinks } from '../data/contactLinks.js'

const links = [
  { label: 'Collections', href: '#collections' },
  { label: 'Products', href: '#products' },
  { label: 'Our story', href: '#about' },
  { label: 'Tailoring', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer({ onBagOpen }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="footer-logo-link" href="#home" aria-label="SAGE SUIT home">
            <img src="/images/brand/IMG_1047.JPG.jpeg" alt="SAGE SUIT logo" loading="lazy" />
          </a>
          <p>Modern suiting.<br />Timeless style. Based in Rwanda.</p>
          <div className="footer-social">
            <a href={contactLinks.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label="SAGE SUIT on WhatsApp">
              <SocialIcon platform="whatsapp" />
            </a>
            <a href={contactLinks.instagram.href} target="_blank" rel="noopener noreferrer" aria-label="SAGE SUIT on Instagram">
              <SocialIcon platform="instagram" />
            </a>
          </div>
        </div>
        <div className="footer-links">
          <p className="footer-heading">Explore</p>
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
          <button type="button" onClick={onBagOpen}>Shopping bag</button>
        </div>
        <div className="footer-note">
          <p className="footer-heading">A considered way to dress.</p>
          <p>Refined tailoring for the life you lead.</p>
          <span>Kigali · Rwanda</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SAGE SUIT</span>
        <span>Rwanda · Currency: RWF</span>
      </div>
    </footer>
  )
}
