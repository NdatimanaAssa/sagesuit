import React from 'react'

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div
        className="product-art"
        role="img"
        aria-label={`${product.name}, ${product.color}`}
      >
        <img src={encodeURI(product.image)} alt="" loading="lazy" />
        <span className="product-detail" aria-hidden="true">View details</span>
      </div>
      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.category} · {product.color}</p>
        </div>
        <span className="price-note">{product.price.toLocaleString('en-RW')} RWF</span>
      </div>
      <button className="add-button" type="button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to bag`}>
        <span>Add to bag</span><span aria-hidden="true">+</span>
      </button>
    </article>
  )
}
