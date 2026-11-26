import { useEffect } from 'react'
import { X, ShoppingBag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatters'
import { CartItem } from './CartItem'
import { CheckoutButton } from './CheckoutButton'

export function CartDrawer() {
  const { isCartOpen, closeCart, lines, totalQuantity, subtotal } = useCart()

  // Prevent background scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isCartOpen])

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        closeCart()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isCartOpen, closeCart])

  if (!isCartOpen) return null

  // Free shipping threshold ($150)
  const FREE_SHIPPING_THRESHOLD = 150
  const currentSubtotal = subtotal ? Number(subtotal.amount) : 0
  const progressToFreeShipping = Math.min(100, (currentSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - currentSubtotal)

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside aria-label="Shopping Cart Drawer" className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 animate-slide-left">
          {/* Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-stone-900" />
              <h2 className="font-serif text-lg font-semibold text-stone-900 uppercase tracking-wider">
                Shopping Bag
              </h2>
              <span className="text-xs text-stone-500 font-medium">({totalQuantity})</span>
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="p-1.5 text-stone-400 hover:text-stone-900 transition-colors rounded-sm"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Banner */}
          <div className="bg-stone-50 border-b border-stone-200/70 p-3 text-xs">
            {amountRemaining > 0 ? (
              <p className="text-stone-700 text-center font-medium">
                Add{' '}
                <span className="font-semibold text-stone-950">
                  {formatPrice(amountRemaining, subtotal?.currencyCode || 'USD')}
                </span>{' '}
                more for complimentary shipping
              </p>
            ) : (
              <p className="text-emerald-700 text-center font-semibold flex items-center justify-center gap-1">
                <span>✓ You qualify for complimentary worldwide shipping!</span>
              </p>
            )}
            <div className="w-full bg-stone-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-stone-900 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-stone-100">
            {lines.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-stone-900 mb-1">
                  Your bag is empty
                </h3>
                <p className="text-xs text-stone-500 max-w-xs mb-6">
                  Explore our curated collection and discover bespoke artisan goods.
                </p>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-widest font-medium rounded-sm transition-colors"
                >
                  <span>Start Shopping</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              lines.map((line) => <CartItem key={line.id} line={line} />)
            )}
          </div>

          {/* Footer & Checkout */}
          {lines.length > 0 && (
            <div className="border-t border-stone-200 p-5 bg-stone-50/60 space-y-4">
              {/* Cost breakdown */}
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between items-center text-sm font-semibold text-stone-950 pt-1">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal?.amount, subtotal?.currencyCode)}</span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Taxes, customs duties, and shipping are calculated at Shopify checkout.
                </p>
              </div>

              {/* Checkout CTA */}
              <CheckoutButton size="md" />

              <div className="text-center pt-1">
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="text-xs text-stone-600 hover:text-stone-950 underline underline-offset-4 transition-colors font-medium"
                >
                  View full cart details
                </Link>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}
