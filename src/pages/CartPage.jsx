import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatters'
import { CartItem } from '../components/cart/CartItem'
import { CheckoutButton } from '../components/cart/CheckoutButton'

export function CartPage() {
  const { lines, totalQuantity, subtotal, total, clearCart } = useCart()

  if (lines.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-stone-900 mb-2 uppercase">
          Your Bag is Empty
        </h1>
        <p className="text-sm text-stone-500 mb-8 max-w-sm mx-auto">
          You currently have no items in your shopping bag. Discover our latest arrivals and timeless pieces.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-8 py-4 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-baseline justify-between border-b border-stone-200 pb-6 gap-2">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-semibold">
            Order Review
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 uppercase mt-1">
            Shopping Bag ({totalQuantity})
          </h1>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="text-xs text-stone-500 hover:text-red-600 transition-colors underline"
        >
          Clear entire bag
        </button>
      </div>

      {/* Grid: Line Items + Order Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Line Items (8 Cols) */}
        <div className="lg:col-span-8 divide-y divide-stone-100 border-b border-stone-200 lg:border-b-0">
          {lines.map((line) => (
            <CartItem key={line.id} line={line} />
          ))}

          <div className="pt-6">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-stone-600 hover:text-stone-950 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>

        {/* Right: Summary & Checkout (4 Cols) */}
        <div className="lg:col-span-4">
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 space-y-6 sticky top-28">
            <h2 className="font-serif text-lg font-bold text-stone-900 uppercase tracking-wide">
              Summary
            </h2>

            <div className="space-y-3 text-xs text-stone-600 border-b border-stone-200 pb-6">
              <div className="flex justify-between items-center text-sm font-semibold text-stone-950">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal?.amount, subtotal?.currencyCode)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span className="text-stone-900 font-medium">
                  Calculated at Shopify checkout
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Taxes & Duties</span>
                <span className="text-stone-900 font-medium">
                  Calculated at Shopify checkout
                </span>
              </div>
            </div>

            {total && (
              <div className="flex justify-between items-center text-base font-bold text-stone-950">
                <span>Total Due</span>
                <span>{formatPrice(total.amount, total.currencyCode)}</span>
              </div>
            )}

            {/* Shopify-Managed Checkout Button */}
            <CheckoutButton size="lg" />

            <p className="text-[11px] text-stone-500 text-center leading-normal">
              By proceeding, you will be redirected to Shopify's encrypted checkout server to securely complete payment.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
