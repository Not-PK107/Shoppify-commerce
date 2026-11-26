import { Link } from 'react-router-dom'
import { ShieldCheck, Truck, RefreshCw, Lock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Proposition Badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-stone-800/80">
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-200">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide">Shopify Checkout</h3>
              <p className="text-xs text-stone-400 mt-1">
                Enterprise-grade Level 1 PCI-DSS compliant checkout and payments.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-200">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide">Complimentary Shipping</h3>
              <p className="text-xs text-stone-400 mt-1">
                Free standard delivery on orders over $150 worldwide.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-200">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide">30-Day Returns</h3>
              <p className="text-xs text-stone-400 mt-1">
                Effortless return and exchange process for complete peace of mind.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide">Authentic Craft</h3>
              <p className="text-xs text-stone-400 mt-1">
                Curated premium materials engineered with exceptional attention to detail.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 py-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="font-serif text-2xl tracking-[0.2em] font-semibold text-white uppercase">
              ATELIER
            </div>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              A bespoke headless e-commerce storefront powered by React, Vite, and Shopify Storefront GraphQL API 2026-10. Complete with real-time shopping cart synchronization and Shopify-hosted checkout.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-stone-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Shopify Storefront API v2026-10</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Account */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-4">
              Account
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Customer Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <span className="text-stone-500 text-xs">Guest Checkout Enabled</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-4">
              Stay Connected
            </h4>
            <p className="text-xs text-stone-400 mb-3">
              Subscribe to receive preview access to limited product drops.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-stone-900 border border-stone-800 rounded-l-md px-3 py-2 text-xs text-white placeholder-stone-400 focus:outline-hidden focus:border-stone-600"
                />
                <button
                  type="submit"
                  className="bg-stone-100 hover:bg-white text-stone-950 font-medium px-3 py-2 text-xs rounded-r-md transition-colors"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} ATELIER Headless. Powered by Shopify.</p>
          <div className="flex items-center space-x-6">
            <span>PCI-DSS Level 1 Certified</span>
            <span>256-Bit SSL Encryption</span>
            <span>Shopify-Managed Payments</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
