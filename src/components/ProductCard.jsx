import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './ProductCard.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [showAddedMessage, setShowAddedMessage] = useState(false)

  function handleAddToCart() {
    addToCart(product)
    setShowAddedMessage(true)
  }

  return (
    <article className="api-product-card">
      <div className="api-product-image">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="api-product-content">
        <p className="api-product-category">{product.category}</p>
        <h3>{product.title}</h3>

        <div className="api-product-meta">
          <p className="api-product-price">${product.price.toFixed(2)}</p>
          <p className="api-product-rating" aria-label={`${product.rating.rate} out of 5 stars`}>
            <span aria-hidden="true">★</span> {product.rating.rate}
            <span className="api-rating-count">({product.rating.count})</span>
          </p>
        </div>

        <div className="api-product-actions">
          <Link
            className="details-button"
            to={`/product/${product.id}`}
          >
            View Details
          </Link>
          <button
            className="add-to-cart-button"
            type="button"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
        <p className="api-product-added" role="status" aria-live="polite">
          {showAddedMessage ? 'Added to cart!' : ''}
        </p>
      </div>
    </article>
  )
}

export default ProductCard
