import { useState, useEffect, useCallback, useMemo } from 'react'
import { shopifyService } from '../api/shopifyService'
import { storage } from '../utils/storage'
import { useShopConfig } from '../hooks/useShopConfig'
import { CartContext } from './cartContextInstance'

export function CartProvider({ children }) {
  const { config } = useShopConfig()
  const [cart, setCart] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const [error, setError] = useState(null)
  const [notification, setNotification] = useState(null)

  // Show temporary toast notification
  const notify = useCallback((message, type = 'success') => {
    setNotification({ id: Date.now(), message, type })
  }, [])

  const dismissNotification = useCallback(() => {
    setNotification(null)
  }, [])

  // Auto-dismiss notification after 4 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null)
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [notification])

  // Restore existing cart from localStorage on mount
  useEffect(() => {
    let isMounted = true

    async function restoreCart() {
      if (!config.isConfigured) {
        setIsInitialLoading(false)
        return
      }

      const savedCartId = storage.getCartId()
      if (!savedCartId) {
        setIsInitialLoading(false)
        return
      }

      try {
        const existingCart = await shopifyService.getCart(savedCartId)
        if (!isMounted) return

        if (existingCart && existingCart.id) {
          setCart(existingCart)
        } else {
          // Cart has expired or was checked out; clean up storage
          storage.clearCartId()
          setCart(null)
        }
      } catch (err) {
        console.warn('Failed to restore cart:', err)
        storage.clearCartId()
        if (isMounted) setCart(null)
      } finally {
        if (isMounted) setIsInitialLoading(false)
      }
    }

    restoreCart()

    return () => {
      isMounted = false
    }
  }, [config.isConfigured])

  // Add line to cart
  const addToCart = useCallback(
    async (merchandiseId, quantity = 1, options = {}) => {
      if (!merchandiseId) {
        throw new Error('Merchandise ID (variant) is required to add to cart')
      }

      setIsLoading(true)
      setError(null)

      try {
        let updatedCart = null
        const currentCartId = cart?.id || storage.getCartId()

        if (!currentCartId) {
          // Create a brand new cart
          updatedCart = await shopifyService.createCart([
            { merchandiseId, quantity: Math.max(1, quantity) },
          ])
        } else {
          try {
            // Add lines to existing cart
            updatedCart = await shopifyService.addCartLines(currentCartId, [
              { merchandiseId, quantity: Math.max(1, quantity) },
            ])
          } catch (addError) {
            console.warn('Adding to existing cart failed; creating a fresh cart...', addError)
            storage.clearCartId()
            updatedCart = await shopifyService.createCart([
              { merchandiseId, quantity: Math.max(1, quantity) },
            ])
          }
        }

        if (updatedCart && updatedCart.id) {
          setCart(updatedCart)
          storage.setCartId(updatedCart.id)

          const itemTitle = options.title || 'Product'
          notify(`Added "${itemTitle}" to your shopping bag`, 'success')

          if (options.openDrawer !== false) {
            setIsCartOpen(true)
          }

          return updatedCart
        } else {
          throw new Error('Could not retrieve updated cart from Shopify')
        }
      } catch (err) {
        console.error('addToCart error:', err)
        setError(err.message)
        notify(err.message || 'Failed to add item to bag', 'error')
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [cart, notify]
  )

  // Update line quantity
  const updateQuantity = useCallback(
    async (lineId, quantity) => {
      if (!cart?.id || !lineId) return

      setIsLoading(true)
      setError(null)

      try {
        let updatedCart
        if (quantity <= 0) {
          updatedCart = await shopifyService.removeCartLines(cart.id, [lineId])
        } else {
          updatedCart = await shopifyService.updateCartLines(cart.id, [
            { id: lineId, quantity },
          ])
        }

        if (updatedCart) {
          setCart(updatedCart)
          return updatedCart
        }
      } catch (err) {
        console.error('updateQuantity error:', err)
        setError(err.message)
        notify(err.message || 'Failed to update item quantity', 'error')
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [cart, notify]
  )

  // Remove line from cart
  const removeFromCart = useCallback(
    async (lineId) => {
      if (!cart?.id || !lineId) return

      setIsLoading(true)
      setError(null)

      try {
        const updatedCart = await shopifyService.removeCartLines(cart.id, [lineId])
        if (updatedCart) {
          setCart(updatedCart)
          notify('Item removed from your bag', 'info')
          return updatedCart
        }
      } catch (err) {
        console.error('removeFromCart error:', err)
        setError(err.message)
        notify(err.message || 'Failed to remove item', 'error')
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [cart, notify]
  )

  // Clear local cart
  const clearCart = useCallback(() => {
    storage.clearCartId()
    setCart(null)
  }, [])

  // Refresh cart from server
  const refreshCart = useCallback(async () => {
    const cartId = cart?.id || storage.getCartId()
    if (!cartId) return null

    setIsLoading(true)
    try {
      const refreshed = await shopifyService.getCart(cartId)
      if (refreshed) {
        setCart(refreshed)
      } else {
        storage.clearCartId()
        setCart(null)
      }
      return refreshed
    } catch (err) {
      console.warn('refreshCart error:', err)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [cart?.id])

  // Proceed to Shopify Managed Checkout
  const proceedToCheckout = useCallback(() => {
    if (!cart?.checkoutUrl) {
      notify('Checkout URL is not available. Please verify cart items.', 'error')
      return
    }

    // Redirect directly to Shopify's secure checkout page
    window.location.href = cart.checkoutUrl
  }, [cart, notify])

  // Drawer controls
  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), [])

  // Computed cart metrics
  const totalQuantity = useMemo(() => {
    return cart?.totalQuantity || 0
  }, [cart?.totalQuantity])

  const subtotal = useMemo(() => {
    return cart?.cost?.subtotalAmount || null
  }, [cart?.cost?.subtotalAmount])

  const total = useMemo(() => {
    return cart?.cost?.totalAmount || null
  }, [cart?.cost?.totalAmount])

  const lines = useMemo(() => {
    return cart?.lines?.edges?.map((edge) => edge.node) || []
  }, [cart?.lines?.edges])

  const value = {
    cart,
    cartId: cart?.id || null,
    checkoutUrl: cart?.checkoutUrl || null,
    lines,
    totalQuantity,
    subtotal,
    total,
    isCartOpen,
    isLoading,
    isInitialLoading,
    error,
    notification,
    openCart,
    closeCart,
    toggleCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart,
    proceedToCheckout,
    dismissNotification,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export { useCart, CartContext } from '../hooks/useCart'

