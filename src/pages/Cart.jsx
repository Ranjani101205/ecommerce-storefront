import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './Cart.css'

function Cart() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart()

  return (
    <section className="cart-page" aria-labelledby="cart-page-title">
      <div className="cart-page-heading">
        <p className="eyebrow">The good things you picked</p>
        <h1 id="cart-page-title">Your Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-cart-icon" aria-hidden="true">♡</span>
          <h2>Your cart is waiting for a little joy</h2>
          <p>Looks like you haven’t added anything yet. Find something you love!</p>
          <Link className="primary-button" to="/#products">
            Continue Shopping <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : (
        <div className="cart-page-layout">
          <div className="cart-page-items">
            {cartItems.map(({ product, quantity }) => (
              <article className="cart-page-item" key={product.id}>
                <div className="cart-page-image">
                  <img src={product.image} alt={product.title} />
                </div>

                <div className="cart-page-product-info">
                  <p className="cart-page-category">{product.category}</p>
                  <h2>{product.title}</h2>
                  <p className="cart-page-unit-price">${product.price.toFixed(2)} each</p>
                </div>

                <div className="cart-quantity-control" aria-label={`Quantity for ${product.title}`}>
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${product.title}`}
                    onClick={() => decreaseQuantity(product.id)}
                  >
                    −
                  </button>
                  <span aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${product.title}`}
                    onClick={() => increaseQuantity(product.id)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-line-subtotal">
                  <div>
                    <span>Subtotal</span>
                    <strong>${(product.price * quantity).toFixed(2)}</strong>
                  </div>
                  <button
                    className="cart-page-remove"
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.title} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}

            <Link className="cart-page-back-link" to="/#products">
              <span aria-hidden="true">←</span> Continue Shopping
            </Link>
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="cart-summary-line">
              <span>Items ({cartCount})</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-line cart-summary-total">
              <span>Total</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
            <Link className="primary-button cart-summary-button" to="/#products">
              Continue Shopping <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}

export default Cart
