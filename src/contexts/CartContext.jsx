
import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  function addToCart(book) {
    setCart((currentCart) => {
      const alreadyExists = currentCart.some(
        (item) => item.id === book.id,
      )

      if (alreadyExists) {
        return currentCart
      }

      return [...currentCart, book]
    })
  }

  function removeFromCart(bookId) {
    setCart((currentCart) =>
      currentCart.filter((book) => book.id !== bookId),
    )
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
