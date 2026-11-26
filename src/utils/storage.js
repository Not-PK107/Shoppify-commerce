const CART_ID_KEY = 'shopify_headless_cart_id'

export const storage = {
  getCartId() {
    try {
      return localStorage.getItem(CART_ID_KEY) || null
    } catch {
      return null
    }
  },

  setCartId(id) {
    try {
      if (id) {
        localStorage.setItem(CART_ID_KEY, id)
      } else {
        localStorage.removeItem(CART_ID_KEY)
      }
    } catch (e) {
      console.warn('Unable to persist cart ID to localStorage:', e)
    }
  },

  clearCartId() {
    try {
      localStorage.removeItem(CART_ID_KEY)
    } catch (e) {
      console.warn('Unable to remove cart ID from localStorage:', e)
    }
  },
}
