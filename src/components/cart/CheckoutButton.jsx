import { useState } from 'react'
import { Lock, ArrowRight, Loader2, ShieldCheck } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export function CheckoutButton({ className = '', size = 'md' }) {
  const { checkoutUrl, totalQuantity, proceedToCheckout } = useCart()
  const [isRedirecting, setIsRedirecting] = useState(false)

  const handleCheckout = () => {
    if (!checkoutUrl || totalQuantity === 0) return
    setIsRedirecting(true)
    // Directly trigger redirect to Shopify's hosted checkout URL
    proceedToCheckout()
  }

  const disabled = totalQuantity === 0 || !checkoutUrl || isRedirecting

  return (
    <div className="w-full space-y-2">
      <button
        type="button"
        onClick={handleCheckout}
        disabled={disabled}
        className={`w-full bg-stone-900 hover:bg-stone-800 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-medium flex items-center justify-center gap-2 rounded-sm transition-all duration-200 shadow-sm ${
          size === 'lg' ? 'py-4 text-sm' : 'py-3.5 text-xs'
        } uppercase tracking-[0.15em] ${className}`}
      >
        {isRedirecting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Redirecting to Shopify...</span>
          </>
        ) : (
          <>
            <Lock className="w-3.5 h-3.5" />
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 pt-1">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span>Official Shopify-Managed Checkout & Payment</span>
      </div>
    </div>
  )
}
