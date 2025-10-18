import { createContext, useEffect } from 'react'
import { food_list } from '../assets/assets'
import { useState } from 'react'

export const StoreContext = createContext(null)

const StoreContextProvider = ({ children, value }) => {

  const [cartItems, setCartItems] = useState({});

  const addToCart = (itemId) => {
    if (cartItems[itemId]) {
      setCartItems((prevCart) => ({
        ...prevCart,
        [itemId]: prevCart[itemId] + 1
      }));
    } else {
      setCartItems((prevCart) => ({
        ...prevCart,
        [itemId]: 1
      }));
    }
  }

  const removeFromCart = (itemId) => {
    setCartItems((prevCart) => ({
      ...prevCart,
      [itemId]: prevCart[itemId] - 1
    }));
  }

 
  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart
  }
  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  )
}
export default StoreContextProvider