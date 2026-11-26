import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ShoppingBag, ArrowRight, ShieldCheck, Mail } from 'lucide-react'
import { useCart } from '../hooks/useCart'

export function OrderConfirmationPage() {
  const { clearCart } = useCart()

  // On return from checkout, clear the completed cart from localStorage
  useEffect(() => {
    clearCart()
  }, [clearCart])

  return (
    <div className="min-h-[65vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full bg-white border border-stone-200 rounded-sm p-8 sm:p-10 shadow-xs text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">
            Shopify Checkout Complete
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mt-3 uppercase">
            Thank You For Your Order
          </h1>
          <p className="text-sm text-stone-600 mt-2 leading-relaxed">
            Your transaction was processed securely through Shopify’s global payment infrastructure.
          </p>
        </div>

        <div className="p-4 bg-stone-50 border border-stone-200 rounded-sm text-left space-y-3">
          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-stone-700 shrink-0 mt-0.5" />
            <p className="text-xs text-stone-600 leading-relaxed">
              <strong>Order Confirmation & Receipt:</strong> A detailed confirmation email with your order summary and delivery tracking details has been dispatched to your email address by Shopify.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-xs text-stone-600 leading-relaxed">
              <strong>Payment Status:</strong> Payment capture, tax computation, and order fulfillment are managed directly within your Shopify Admin.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-stone-950 hover:bg-stone-800 text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-colors shadow-xs"
          >
            <span>Return to Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="text-[11px] text-stone-400 flex items-center justify-center gap-2">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Your shopping bag has been cleared for your next visit.</span>
        </div>
      </div>
    </div>
  )
}
