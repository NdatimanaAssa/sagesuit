import React from 'react'
import { productGallery } from '../data/productGallery.js'

export default function ProductGallery() {
  return (
    <section className="product-gallery-section section-pad" id="products" aria-labelledby="product-gallery-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Product gallery</p>
          <h2 id="product-gallery-title">A closer look at our suits.</h2>
          <p className="section-intro">Explore the silhouettes and details across our suit collection.</p>
        </div>
      </div>
      <div className="product-gallery-grid">
        {productGallery.map((product, index) => (
          <article className="product-gallery-card" key={product.image}>
            <div className="product-gallery-photo">
              <img src={encodeURI(product.image)} alt={product.alt} loading="lazy" />
            </div>
            <div className="product-gallery-caption">
              <p className="eyebrow">Product / {String(index + 1).padStart(2, '0')}</p>
              <h3>{product.name}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
