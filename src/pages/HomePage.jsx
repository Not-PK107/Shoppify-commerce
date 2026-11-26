import { useState, useEffect } from 'react'
import { ArrowRight, Sparkles, Shield, Compass, Truck, CheckCircle2, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { useCart } from '../hooks/useCart'
import { ProductGrid } from '../components/product/ProductGrid'
import { ProductGridSkeleton } from '../components/common/Loader'
import { ErrorState } from '../components/common/ErrorState'

export function HomePage() {
  const [searchParams] = useSearchParams()
  const { clearCart } = useCart()
  const [orderNotification, setOrderNotification] = useState(null)

  const { products, isLoading: productsLoading, error: productsError, refetch } = useProducts({
    first: 8,
  })

  // Detect post-checkout return from Shopify payment gateway
  useEffect(() => {
    const isOrderCompleted =
      searchParams.get('order_completed') === 'true' ||
      searchParams.get('checkout_completed') === 'true' ||
      searchParams.get('status') === 'success' ||
      searchParams.has('order_id') ||
      searchParams.has('checkout_token')

    if (isOrderCompleted) {
      // Clear the completed cart from localStorage
      clearCart()

      setOrderNotification({
        title: 'Thank You For Your Order!',
        message:
          'Your payment was processed securely by Shopify. An official confirmation email with your order receipt and tracking details has been sent to your email address.',
      })

      // Clean the query parameters from the address bar without page reload
      window.history.replaceState({}, '', '/')
    }
  }, [searchParams, clearCart])

  return (
    <div className="space-y-16 pb-20">
      {/* Post-Checkout Return Banner (Shows on Home Page after payment completion) */}
      {orderNotification && (
        <aside aria-label="Order Confirmation Notification" className="bg-emerald-900 text-white py-4 px-4 sm:px-6 shadow-md border-b border-emerald-800 animate-slide-down">
          <div className="max-w-7xl mx-auto flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold tracking-wide uppercase text-emerald-100">
                  {orderNotification.title}
                </h2>
                <p className="text-xs text-emerald-200 mt-0.5 leading-relaxed">
                  {orderNotification.message}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOrderNotification(null)}
              className="text-emerald-300 hover:text-white p-1 transition-colors"
              aria-label="Dismiss message"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}

      {/* Editorial Hero Section */}
      <section className="relative bg-stone-900 text-white min-h-[75vh] flex items-center justify-center overflow-hidden">
        {/* Subtle geometric background overlay */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>

        <div className="relative max-w-5xl mx-auto px-6 py-24 text-center z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-stone-300 text-xs uppercase tracking-[0.2em] font-medium mb-6 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Storefront API 2026-10 Powered</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight uppercase leading-[1.1] mb-6 text-stone-50">
            Crafted for <span className="italic font-normal">Elegance</span>.
            <br />
            Engineered for <span className="text-stone-300">Speed</span>.
          </h1>

          <p className="text-base sm:text-lg text-stone-300 max-w-2xl mb-10 leading-relaxed font-light">
            A bespoke headless commerce experience seamlessly unified with Shopify’s global infrastructure, instant cart synchronization, and secure native checkout.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              to="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-stone-100 text-stone-950 text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all shadow-lg hover:shadow-xl"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/*/!* Feature Pillars *!/*/}
      {/*<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">*/}
      {/*  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-stone-200">*/}
      {/*    <div className="flex items-start gap-4">*/}
      {/*      <div className="p-3 bg-stone-100 text-stone-900 rounded-lg">*/}
      {/*        <Compass className="w-6 h-6" />*/}
      {/*      </div>*/}
      {/*      <div>*/}
      {/*        <h3 className="font-serif text-base font-semibold text-stone-900 uppercase tracking-wide">*/}
      {/*          Headless Architecture*/}
      {/*        </h3>*/}
      {/*        <p className="text-xs text-stone-500 mt-1 leading-relaxed">*/}
      {/*          React 19 + Vite frontend communicating directly with Shopify Storefront GraphQL 2026-10.*/}
      {/*        </p>*/}
      {/*      </div>*/}
      {/*    </div>*/}

      {/*    <div className="flex items-start gap-4">*/}
      {/*      <div className="p-3 bg-stone-100 text-stone-900 rounded-lg">*/}
      {/*        <Truck className="w-6 h-6" />*/}
      {/*      </div>*/}
      {/*      <div>*/}
      {/*        <h3 className="font-serif text-base font-semibold text-stone-900 uppercase tracking-wide">*/}
      {/*          Instant Cart State*/}
      {/*        </h3>*/}
      {/*        <p className="text-xs text-stone-500 mt-1 leading-relaxed">*/}
      {/*          Persistent server-synchronized shopping cart with real-time totals and zero latency.*/}
      {/*        </p>*/}
      {/*      </div>*/}
      {/*    </div>*/}

      {/*    <div className="flex items-start gap-4">*/}
      {/*      <div className="p-3 bg-stone-100 text-stone-900 rounded-lg">*/}
      {/*        <Shield className="w-6 h-6" />*/}
      {/*      </div>*/}
      {/*      <div>*/}
      {/*        <h3 className="font-serif text-base font-semibold text-stone-900 uppercase tracking-wide">*/}
      {/*          Shopify-Managed Payments*/}
      {/*        </h3>*/}
      {/*        <p className="text-xs text-stone-500 mt-1 leading-relaxed">*/}
      {/*          PCI-DSS Level 1 certified Shopify hosted checkout. Customer payment data is never handled in React.*/}
      {/*        </p>*/}
      {/*      </div>*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-semibold">
              Curated Selection
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1 uppercase">
              Featured Pieces
            </h2>
          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-stone-900 hover:text-stone-600 transition-colors mt-2 sm:mt-0"
          >
            <span>View All Products</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {productsError ? (
          <ErrorState
            title="Unable to load products from Shopify"
            message={productsError}
            onRetry={refetch}
          />
        ) : productsLoading ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <ProductGrid products={products} />
        )}
      </section>

      {/* Editorial Callout */}
      <section className="bg-stone-100 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-stone-600 font-semibold">
            The ATELIER Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
            "Design is not merely aesthetic ornamentation — it is the seamless confluence of utility, craft, and technology."
          </h2>
          <p className="text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
            Every product in our store is retrieved dynamically from your Shopify development catalog via the high-performance Storefront API version 2026-10.
          </p>
        </div>
      </section>
    </div>
  )
}
