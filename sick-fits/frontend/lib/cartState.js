import { createContext, useContext, useState } from 'react';

const LocalStateContext = createContext();
const LocalStateProvider = LocalStateContext.Provider;

/**
 * CUSTOM PROVIDER
 *  Context
 *      We will store data (state) and functionality (updaters) in here
 *  Accessibility
 *      Anyone can access it via the consumer!
 */
function CartStateProvider({ children }) {
  // closed by default
  const [cartOpen, setCartOpen] = useState(false);

  function toggleCart() {
    setCartOpen(!cartOpen); // ! (bang) in JS gives u the opposite of true or false
  }

  function closeCart() {
    setCartOpen(false);
  }
  function openCart() {
    setCartOpen(true);
  }

  return (
    <LocalStateProvider
      value={{ cartOpen, setCartOpen, toggleCart, closeCart, openCart }}
    >
      {children}
    </LocalStateProvider>
  );
}
/**
 * CUSTOM HOOK
 *  Context
 *      A custom hook for accessing the cart local state
 */
function useCart() {
  // useContext is the consumer accessing the local state
  const all = useContext(LocalStateContext);
  return all;
}
export { CartStateProvider, useCart };
