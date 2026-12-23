import React from 'react'

export default function Hero({ onExplore }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow">The art of dressing well</p>
        <h1 id="hero-title">Tailored to<br />stand apart.</h1>
        <p className="hero-copy">
          Quiet confidence. Sharp silhouettes. Discover modern suiting for men and women, from Rwanda.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#collection" onClick={() => onExplore('Men')}>Shop men</a>
          <a className="button button-outline-light" href="#collection" onClick={() => onExplore('Women')}>Shop women</a>
        </div>
      </div>
      <span className="hero-index" aria-hidden="true">S / 01 — KIGALI, RWANDA</span>
    </section>
  )
}
