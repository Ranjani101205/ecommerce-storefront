import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'little-finds-cart'

function isValidCartItem(item) {
  if (!item || typeof item !== 'object' || !item.product || typeof item.product !== 'object') {
    return false
  }

  const productId = item.product.id
  const hasValidId =
    (typeof productId === 'number' && Number.isFinite(productId)) ||
    (typeof productId === 'string' && productId.trim() !== '')

  return (
    hasValidId &&
    typeof item.product.title === 'string' &&
    typeof item.product.price === 'number' &&
    Number.isFinite(item.product.price) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  )
}

function loadCartItems() {
  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY)

    if (!savedCart) {
      return []
    }

    const parsedCart = JSON.parse(savedCart)

    if (!Array.isArray(parsedCart)) {
      console.error('Saved cart data was not a list. Starting with an empty cart.')
      return []
    }

    const validItems = parsedCart.filter(isValidCartItem)

    if (validItems.length !== parsedCart.length) {
      console.error('Invalid saved cart items were ignored.')
    }

    const mergedItems = new Map()

    validItems.forEach((item) => {
      const existingItem = mergedItems.get(item.product.id)

      if (existingItem) {
        mergedItems.set(item.product.id, {
          ...existingItem,
          quantity: existingItem.quantity + item.quantity,
        })
      } else {
        mergedItems.set(item.product.id, item)
      }
    })

    return Array.from(mergedItems.values())
  } catch (error) {
    console.error('Could not load the saved cart from LocalStorage:', error)
    return []
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCartItems)
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0)
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
    } catch (error) {
      console.error('Could not save the cart to LocalStorage:', error)
    }
  }, [cartItems])

  function addToCart(product) {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.product.id === product.id)

      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...items, { product, quantity: 1 }]
    })
  }

  function increaseQuantity(productId) {
    setCartItems((items) =>
      items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  function removeFromCart(productId) {
    setCartItems((items) => items.filter((item) => item.product.id !== productId))
  }

  function decreaseQuantity(productId) {
    setCartItems((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// Keep the context hook beside its provider for easy reuse throughout the app.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const cart = useContext(CartContext)

  if (!cart) {
    throw new Error('useCart must be used inside a CartProvider')
  }

  return cart
}
