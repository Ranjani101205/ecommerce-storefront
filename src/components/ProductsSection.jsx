import { useEffect, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import './ProductsSection.css'

const PRODUCTS_API_URL = 'https://fakestoreapi.com/products'

function ProductsSection() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_API_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('The products response was not a list')
        }

        setProducts(data)
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return
        }

        console.error('Could not load products:', fetchError)
        setError('We couldn’t load the products. Check your connection and try again.')
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadProducts()

    return () => controller.abort()
  }, [retryCount])

  function retryLoadingProducts() {
    setError('')
    setIsLoading(true)
    setRetryCount((count) => count + 1)
  }

  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The full collection, fetched fresh</p>
          <h2>Find something to love</h2>
        </div>
        <a className="text-link" href="#cart">
          See what’s in your cart <span aria-hidden="true">→</span>
        </a>
      </div>

      {isLoading && (
        <p className="catalog-message" role="status">Loading products...</p>
      )}

      {!isLoading && error && (
        <div className="catalog-error" role="alert">
          <p>{error}</p>
          <button
            className="catalog-retry"
            type="button"
            onClick={retryLoadingProducts}
          >
            Try again
          </button>
        </div>
      )}

      {!isLoading && !error && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductsSection
