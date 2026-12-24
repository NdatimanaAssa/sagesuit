import React, { useEffect, useMemo, useState } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProductCard from './components/ProductCard.jsx'
import ProductGallery from './components/ProductGallery.jsx'
import SocialIcon from './components/SocialIcon.jsx'
import { contactLinks } from './data/contactLinks.js'
import { products } from './data/products.js'

const filters = [
  { label: 'All suits', value: 'All' },
  { label: 'Men', value: 'Men' },
  { label: 'Women', value: 'Women' },
]

function AudienceSection({ category, eyebrow, title, copy, linkLabel, photo, onExplore }) {
  return (
    <article
      className={`editorial-card editorial-${category.toLowerCase()}`}
      id={category.toLowerCase()}
      aria-label={`${category}'s tailoring fashion campaign`}
    >
      <img className="editorial-photo" src={encodeURI(photo)} alt="" loading="lazy" />
      <div className="editorial-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
        <p>{copy}</p>
        <a className="text-link text-link-light" href="#collection" onClick={() => onExplore(category)}>
          {linkLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

function BagDrawer({ items, onClose, onRemove }) {
  const bagProducts = useMemo(() => {
    const grouped = new Map()
    items.forEach((item) => {
      const current = grouped.get(item.id)
      grouped.set(item.id, { product: item, quantity: (current?.quantity ?? 0) + 1 })
    })
    return [...grouped.values()]
  }, [items])

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <div className="drawer-layer">
      <button className="drawer-scrim" type="button" onClick={onClose} aria-label="Close shopping bag" />
      <aside className="bag-drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title">
        <div className="drawer-heading">
          <div>
            <p className="eyebrow">Your selection</p>
            <h2 id="bag-title">Shopping bag <span>({items.length})</span></h2>
          </div>
          <button className="icon-button close-button" type="button" onClick={onClose} aria-label="Close shopping bag">×</button>
        </div>
        {bagProducts.length === 0 ? (
          <div className="empty-bag">
            <p>Your bag is waiting for something considered.</p>
            <button className="button button-dark" type="button" onClick={onClose}>Continue exploring</button>
          </div>
        ) : (
          <>
            <ul className="bag-list">
              {bagProducts.map(({ product, quantity }) => (
                <li className="bag-item" key={product.id}>
                  <span className="bag-swatch" aria-hidden="true">
                    <img src={encodeURI(product.image)} alt="" />
                  </span>
                  <div className="bag-item-copy">
                    <h3>{product.name}</h3>
                    <span>{product.category} · {product.color} · Qty {quantity}</span>
                    <strong>{product.price.toLocaleString('en-RW')} RWF</strong>
                  </div>
                  <button type="button" className="remove-button" onClick={() => onRemove(product.id)} aria-label={`Remove one ${product.name} from bag`}>Remove</button>
                </li>
              ))}
            </ul>
            <div className="bag-note">
              <p>Pricing and availability are confirmed personally.</p>
              <a className="button button-dark" href="#contact" onClick={onClose}>Enquire with our team</a>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function CollectionSection({ activeFilter, filteredProducts, onFilter, onReset, onAdd, searchQuery }) {
  return (
    <section className="collection-section section-pad" id="collection" aria-labelledby="collection-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Discover the collection</p>
          <h2 id="collection-title">Timeless essentials.</h2>
          <p className="section-intro">Classic neutrals and expressive colours, styled for work, celebrations and everything in between.</p>
        </div>
        <a className="text-link desktop-link" href="#contact">Enquire about tailoring <span aria-hidden="true">↗</span></a>
      </div>
      <div className="collection-toolbar">
        <div className="filter-list" role="group" aria-label="Filter collection by category">
          {filters.map(({ label, value }) => (
            <button
              className={activeFilter === value ? 'filter-button is-active' : 'filter-button'}
              type="button"
              key={value}
              aria-pressed={activeFilter === value}
              onClick={() => onFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="result-count" aria-live="polite">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          {searchQuery ? ` for “${searchQuery}”` : ''}
        </span>
      </div>
      {filteredProducts.length ? (
        <div className="product-grid">
          {filteredProducts.map((product) => <ProductCard product={product} onAdd={onAdd} key={product.id} />)}
        </div>
      ) : (
        <div className="no-results">
          <p>No pieces match “{searchQuery}”.</p>
          <button className="text-link" type="button" onClick={onReset}>View the full collection <span aria-hidden="true">↗</span></button>
        </div>
      )}
      <p className="placeholder-note">Illustrative collection and prices for this website prototype.</p>
    </section>
  )
}

function FeaturedCollections({ onExplore }) {
  return (
    <section className="featured-section section-pad">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Made to be remembered</p>
          <h2>Find your signature.</h2>
        </div>
        <p className="featured-intro">An edit for every version of you.</p>
      </div>
      <div className="featured-grid">
        <article className="featured-card featured-occasion">
          <span className="featured-index">COLLECTION / 01</span>
          <div>
            <p className="eyebrow">The occasion edit</p>
            <h3>For the days<br />that stay with you.</h3>
            <button type="button" className="text-link" onClick={() => onExplore('All')}>Explore the edit <span aria-hidden="true">↗</span></button>
          </div>
        </article>
        <article className="featured-card featured-everyday">
          <span className="featured-index">COLLECTION / 02</span>
          <div>
            <p className="eyebrow">The everyday edit</p>
            <h3>Quietly<br />exceptional.</h3>
            <button type="button" className="text-link" onClick={() => onExplore('All')}>Explore the edit <span aria-hidden="true">↗</span></button>
          </div>
        </article>
        <article className="featured-card featured-tailored">
          <span className="featured-index">COLLECTION / 03</span>
          <div>
            <p className="eyebrow">Made for you</p>
            <h3>A fit that<br />feels like yours.</h3>
            <a className="text-link" href="#services">Discover tailoring <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [bag, setBag] = useState([])
  const [announcement, setAnnouncement] = useState('')

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return products.filter((product) => {
      const matchesFilter = activeFilter === 'All' || product.category === activeFilter
      const matchesSearch = !query || `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(query)
      return matchesFilter && matchesSearch
    })
  }, [activeFilter, searchQuery])

  useEffect(() => {
    document.body.classList.toggle('drawer-open', bagOpen)
    return () => document.body.classList.remove('drawer-open')
  }, [bagOpen])

  const exploreCategory = (category) => {
    setActiveFilter(category)
    setSearchQuery('')
    setSearchOpen(false)
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
  }

  const addToBag = (product) => {
    setBag((currentBag) => [...currentBag, product])
    setAnnouncement(`${product.name} added to your bag.`)
    window.setTimeout(() => setAnnouncement(''), 3000)
  }

  const removeFromBag = (productId) => {
    setBag((currentBag) => {
      const index = currentBag.findIndex((item) => item.id === productId)
      return index === -1 ? currentBag : currentBag.filter((_, itemIndex) => itemIndex !== index)
    })
  }

  return (
    <>
      <Header
        bagCount={bag.length}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onSearchToggle={() => { setSearchOpen((open) => !open); setMenuOpen(false) }}
        onBagOpen={() => { setBagOpen(true); setMenuOpen(false) }}
        onNavigate={() => setMenuOpen(false)}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main>
        <Hero onExplore={exploreCategory} />
        <section className="introduction section-pad">
          <p className="eyebrow">A point of view, from Rwanda</p>
          <h2>Elegance is not what you wear.<br /><em>It is how you wear it.</em></h2>
          <p className="intro-copy">A modern approach to the art of suiting. Thoughtful in every line, confident in every detail.</p>
        </section>
        <section className="editorial-section section-pad" id="collections" aria-labelledby="editorial-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Shop by collection</p>
              <h2 id="editorial-title">Find your signature style.</h2>
            </div>
          </div>
          <div className="editorial-grid">
            <AudienceSection
              category="Men"
              eyebrow="The men's edit"
              title="Made for the moment."
              copy="From everyday confidence to standout occasions. Discover suiting with presence."
              linkLabel="Explore men"
              photo="/images/collections/men/WhatsApp Image 2026-12-2 at 11.20.16 PM.jpeg"
              onExplore={exploreCategory}
            />
            <AudienceSection
              category="Women"
              eyebrow="The women's edit"
              title="Power in every detail."
              copy="Modern cuts, sophisticated colour and a silhouette that feels unmistakably yours."
              linkLabel="Explore women"
              photo="/images/collections/women/WhatsApp Image 2026-12-23 at 11.20.2 PM.jpeg"
              onExplore={exploreCategory}
            />
          </div>
        </section>
        <CollectionSection
          activeFilter={activeFilter}
          filteredProducts={filteredProducts}
          onFilter={setActiveFilter}
          onReset={() => { setActiveFilter('All'); setSearchQuery('') }}
          onAdd={addToBag}
          searchQuery={searchQuery}
        />
        <ProductGallery />
        <FeaturedCollections onExplore={exploreCategory} />
        <section className="about-section" id="about">
          <div className="about-photo" role="img" aria-label="Tailor working on a brown suit">
            <div className="photo-caption">
              <p className="eyebrow">The finishing touch</p>
              <h3>It’s all in the details.</h3>
              <p>Thoughtful tailoring. A confident fit.</p>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">The Sage Suit identity</p>
            <h2>Elegance is<br />a state of mind.</h2>
            <p>SAGE SUIT is a fashion brand based in Rwanda, bringing a refined, modern point of view to suiting for both men and women. From the boardroom to life’s special occasions, dress with intention.</p>
            <a className="text-link text-link-light" href="#contact">Get to know us <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="services-section section-pad" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The finishing touch</p>
              <h2>Tailoring, considered.</h2>
              <p className="section-intro">The right fit changes everything. Our service details are being prepared for launch.</p>
            </div>
          </div>
          <div className="service-list">
            <article><span>01</span><h3>Personal fitting</h3><p>One-to-one guidance to help find your ideal fit.</p></article>
            <article><span>02</span><h3>Made to measure</h3><p>A considered process, shaped around you.</p></article>
            <article><span>03</span><h3>Finishing details</h3><p>Thoughtful refinements for a polished finish.</p></article>
          </div>
          <p className="placeholder-note">Service availability and booking details to be confirmed.</p>
        </section>
        <section className="contact-section section-pad" id="contact">
          <div className="contact-intro">
            <p className="eyebrow">We're here to help</p>
            <h2>Contact Sage Suit.</h2>
            <p>Need help choosing a suit, finding the right size, or asking about availability? Connect with us in Rwanda.</p>
          </div>
          <div className="contact-options">
            <a className="contact-card" href={contactLinks.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label="Contact SAGE SUIT on WhatsApp">
              <span className="contact-icon"><SocialIcon platform="whatsapp" /></span>
              <div className="contact-copy">
                <h3>WhatsApp</h3>
                <p>Ask about suits, sizes and availability.</p>
                <span className="contact-handle">{contactLinks.whatsapp.handle}</span>
              </div>
              <span className="contact-cta">Chat with us</span>
            </a>
            <a className="contact-card" href={contactLinks.instagram.href} target="_blank" rel="noopener noreferrer" aria-label="Visit SAGE SUIT on Instagram">
              <span className="contact-icon"><SocialIcon platform="instagram" /></span>
              <div className="contact-copy">
                <h3>Instagram</h3>
                <p>Explore our latest looks and send a message.</p>
                <span className="contact-handle">{contactLinks.instagram.handle}</span>
              </div>
              <span className="contact-cta">Visit profile</span>
            </a>
          </div>
        </section>
      </main>
      <Footer onBagOpen={() => setBagOpen(true)} />
      <a
        className="floating-whatsapp"
        href={contactLinks.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SAGE SUIT on WhatsApp"
      >
        <SocialIcon platform="whatsapp" />
        <span>WhatsApp</span>
      </a>
      <p className="visually-hidden" role="status" aria-live="polite">{announcement}</p>
      {bagOpen && <BagDrawer items={bag} onClose={() => setBagOpen(false)} onRemove={removeFromBag} />}
    </>
  )
}
