import { Link, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import ProductDetails from './components/ProductDetails.jsx'
import ProductsSection from './components/ProductsSection.jsx'
import { useCart } from './context/CartContext.jsx'
import Cart from './pages/Cart.jsx'

function HomePage() {
  const { cartItems, cartCount, cartTotal, removeFromCart } = useCart()

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true">✳</span> Small joys, thoughtfully picked</p>
          <h1>Good things for<br />your <span>everyday.</span></h1>
          <p className="hero-description">
            Meet the little things that make ordinary days feel a bit more special.
            Thoughtful finds, happy prices, and a whole lot of charm.
          </p>
          <a className="primary-button" href="#products">
            Explore the collection <span aria-hidden="true">↗</span>
          </a>
          <p className="hero-note"><span aria-hidden="true">♡</span> Picked with care, packed with love</p>
        </div>

        <div className="hero-art" aria-label="A collection of colorful everyday finds">
          <div className="hero-sun" />
          <div className="hero-sparkle sparkle-one" aria-hidden="true">✳</div>
          <div className="hero-sparkle sparkle-two" aria-hidden="true">✦</div>
          <div className="hero-label">a little<br />something<br /><strong>lovely</strong></div>
          <div className="art-object art-vase" aria-hidden="true"><span>🌼</span></div>
          <div className="art-object art-mug" aria-hidden="true"><span>☕</span></div>
          <div className="art-object art-book" aria-hidden="true"><span>✿</span></div>
          <div className="art-ground" />
        </div>
      </section>

      <section className="perks" aria-label="Store benefits">
        <p><span aria-hidden="true">✦</span> Little things, big smiles</p>
        <span className="perk-divider" aria-hidden="true" />
        <p><span aria-hidden="true">♡</span> Made for everyday living</p>
        <span className="perk-divider" aria-hidden="true" />
        <p><span aria-hidden="true">☼</span> A treat for you or them</p>
      </section>

      <ProductsSection />

      <section className="cart-note" id="cart">
        <span className="cart-note-icon" aria-hidden="true">♡</span>
        <div>
          {cartItems.length === 0 ? (
            <>
              <h2>Your cart is ready for a little joy</h2>
              <p>It’s empty for now. Find something you love and it’ll be waiting here.</p>
            </>
          ) : (
            <>
              <h2>Your cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})</h2>
              <ul className="cart-items">
                {cartItems.map(({ product, quantity }) => (
                  <li key={product.id}>
                    <span>{product.title} × {quantity}</span>
                    <span className="cart-item-price">${(product.price * quantity).toFixed(2)}</span>
                    <button
                      className="remove-cart-item"
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.title} from cart`}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <p className="cart-total">
                Total: ${cartTotal.toFixed(2)}
              </p>
            </>
          )}
        </div>
        <Link className="secondary-button" to="/#products">
          {cartItems.length === 0 ? 'Find a favorite' : 'Continue shopping'}
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </>
  )
}

function App() {
  const { cartCount } = useCart()
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const isProductPage = location.pathname.startsWith('/product/')
  const isCartPage = location.pathname === '/cart'

  return (
    <div className="storefront">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Little Finds home">
          <span className="brand-mark" aria-hidden="true">l</span>
          little finds
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <Link className={`nav-link ${isHomePage ? 'active' : ''}`} to="/">Home</Link>
          <Link className={`nav-link ${isProductPage ? 'active' : ''}`} to="/#products">Products</Link>
          <Link className={`cart-link ${isCartPage ? 'active' : ''}`} to="/cart">
            Cart <span className="cart-count">{cartCount}</span>
          </Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">l</span>
          little finds
        </Link>
        <p>Make room for the little things.</p>
        <Link to="/#home">Back to top ↑</Link>
      </footer>
    </div>
  )
}

export default App
