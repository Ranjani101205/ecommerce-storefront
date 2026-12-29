import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './ProductDetails.css'

const PRODUCTS_API_URL = 'https://fakestoreapi.com/products'

function ProductDetailsContent({ id }) {
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [addedMessage, setAddedMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProduct() {
      try {
        const response = await fetch(`${PRODUCTS_API_URL}/${id}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()

        if (!data || !data.id) {
          throw new Error('The requested product was not found')
        }

        setProduct(data)
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return
        }

        console.error('Could not load product details:', fetchError)
        setError('We couldn’t load this product. Please try again later.')
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadProduct()

    return () => controller.abort()
  }, [id])

  function handleAddToCart() {
    addToCart(product)
    setAddedMessage(`${product.title} added to your cart.`)
  }

  return (
    <section className="product-details-page" aria-labelledby="product-details-title">
      <Link className="product-back-button" to="/#products">
        <span aria-hidden="true">←</span> Back to Products
      </Link>

      {isLoading && (
        <p className="product-details-message" role="status">
          Loading product details...
        </p>
      )}

      {!isLoading && error && (
        <p className="product-details-error" role="alert">{error}</p>
      )}

      {!isLoading && !error && product && (
        <article className="product-details-card">
          <div className="product-details-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="product-details-content">
            <p className="product-details-category">{product.category}</p>
            <h1 id="product-details-title">{product.title}</h1>

            <p
              className="product-details-rating"
              aria-label={`${product.rating.rate} out of 5 stars, ${product.rating.count} ratings`}
            >
              <span aria-hidden="true">★</span> {product.rating.rate}
              <span> ({product.rating.count} ratings)</span>
            </p>

            <p className="product-details-description">{product.description}</p>
            <p className="product-details-price">${product.price.toFixed(2)}</p>

            <button
              className="product-details-add-button"
              type="button"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <p className="product-added-message" role="status" aria-live="polite">
              {addedMessage}
            </p>
          </div>
        </article>
      )}
    </section>
  )
}

function ProductDetails() {
  const { id } = useParams()

  return (
    <ProductDetailsContent
      key={id}
      id={id}
    />
  )
}

export default ProductDetails
