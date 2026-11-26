import { useState, useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  Check,
  Lock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { useProduct } from '../hooks/useProduct'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatters'
import { ProductGallery } from '../components/product/ProductGallery'
import { VariantSelector } from '../components/product/VariantSelector'
import { PageLoader } from '../components/common/Loader'
import { ErrorState } from '../components/common/ErrorState'

export function ProductDetailPage() {
  const { handle } = useParams()
  const { product, isLoading, error, refetch } = useProduct(handle)
  const { addToCart } = useCart()

  const [quantity, setQuantity] = useState(1)
  const [selectedOptions, setSelectedOptions] = useState({})
  const [isAdding, setIsAdding] = useState(false)

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState('description')

  // Available variants
  const variants = useMemo(() => {
    return product?.variants?.edges?.map((e) => e.node) || []
  }, [product?.variants?.edges])

  // Images
  const images = useMemo(() => {
    return product?.images?.edges?.map((e) => e.node) || []
  }, [product?.images?.edges])

  // Initialize selected options with first variant on product load
  useEffect(() => {
    if (variants.length > 0) {
      const firstVariant = variants[0]
      const initial = {}
      firstVariant.selectedOptions?.forEach((opt) => {
        initial[opt.name] = opt.value
      })
      setSelectedOptions(initial)
    }
  }, [variants])

  // Determine current active variant based on selected options
  const activeVariant = useMemo(() => {
    if (variants.length === 0) return null
    if (variants.length === 1) return variants[0]

    return (
      variants.find((variant) => {
        return variant.selectedOptions?.every((opt) => {
          return selectedOptions[opt.name] === opt.value
        })
      }) || variants[0]
    )
  }, [variants, selectedOptions])

  const isAvailable = Boolean(product?.availableForSale && activeVariant?.availableForSale)
  const price = activeVariant?.price || product?.priceRange?.minVariantPrice || { amount: '0', currencyCode: 'USD' }
  const compareAtPrice = activeVariant?.compareAtPrice

  const hasDiscount =
    compareAtPrice &&
    Number(compareAtPrice.amount) > Number(price.amount)

  const handleOptionChange = (name, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Add to Bag handler
  const handleAddToCart = async () => {
    if (!activeVariant?.id || !isAvailable) return

    setIsAdding(true)
    try {
      await addToCart(activeVariant.id, quantity, {
        title: product.title,
        openDrawer: true,
      })
    } catch {
      // Handled by context notify
    } finally {
      setIsAdding(false)
    }
  }

  if (isLoading) {
    return <PageLoader message="Loading Product Details..." />
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <ErrorState
          title="Product Not Found"
          message={error || 'The requested product could not be retrieved from Shopify.'}
          onRetry={refetch}
        />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-stone-500 mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-stone-900 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-stone-900 transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-stone-900 font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Gallery (7 Cols) */}
        <div className="lg:col-span-7">
          <ProductGallery images={images} title={product.title} />
        </div>

        {/* Right: Info & Actions (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {/* Header */}
          <div>
            {product.vendor && (
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">
                {product.vendor}
              </span>
            )}
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1 uppercase">
              {product.title}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-xl font-bold text-stone-950">
                {formatPrice(price.amount, price.currencyCode)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-stone-400 line-through">
                  {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                </span>
              )}
              {hasDiscount && (
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                  Save{' '}
                  {formatPrice(
                    Number(compareAtPrice.amount) - Number(price.amount),
                    price.currencyCode
                  )}
                </span>
              )}
            </div>
          </div>

          <div className="border-t border-stone-200"></div>

          {/* Options / Variant Selector */}
          <VariantSelector
            options={product.options}
            variants={variants}
            selectedOptions={selectedOptions}
            onChangeOption={handleOptionChange}
          />

          {/* Quantity Selector */}
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-semibold text-stone-900">
              Quantity
            </span>
            <div className="flex items-center border border-stone-300 w-32 rounded-sm">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-stone-600 hover:text-stone-950 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="flex-1 text-center text-xs font-semibold text-stone-900 select-none">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 text-stone-600 hover:text-stone-950 transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2">
            {/* Primary Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!isAvailable || isAdding}
              className="w-full bg-stone-950 hover:bg-stone-800 disabled:bg-stone-300 text-white font-semibold py-4 px-6 text-xs uppercase tracking-[0.2em] rounded-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm disabled:cursor-not-allowed"
            >
              {isAdding ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>{isAvailable ? 'Add to Bag' : 'Sold Out'}</span>
                </>
              )}
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-200 text-stone-600">
            <div className="flex items-center gap-2 text-xs">
              <Truck className="w-4 h-4 text-stone-800 shrink-0" />
              <span>Complimentary shipping over $150</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <RotateCcw className="w-4 h-4 text-stone-800 shrink-0" />
              <span>30-day effortless returns</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>PCI-DSS Level 1 Shopify Checkout</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Lock className="w-4 h-4 text-stone-800 shrink-0" />
              <span>Encrypted Storefront API v2026-10</span>
            </div>
          </div>

          {/* Accordion Tabs */}
          <div className="pt-4 border-t border-stone-200 space-y-2">
            {/* Description Tab */}
            <div className="border border-stone-200 rounded-sm">
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'description' ? '' : 'description')
                }
                className="w-full p-4 flex items-center justify-between text-left text-xs uppercase tracking-wider font-semibold text-stone-900"
              >
                <span>Product Description</span>
                {openAccordion === 'description' ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {openAccordion === 'description' && (
                <div className="px-4 pb-4 pt-1 text-xs text-stone-600 leading-relaxed space-y-2">
                  {product.descriptionHtml ? (
                    <div
                      dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                      className="prose prose-sm max-w-none prose-stone"
                    />
                  ) : (
                    <p>{product.description || 'No description provided.'}</p>
                  )}
                </div>
              )}
            </div>

            {/* Shipping & Returns Tab */}
            <div className="border border-stone-200 rounded-sm">
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'shipping' ? '' : 'shipping')
                }
                className="w-full p-4 flex items-center justify-between text-left text-xs uppercase tracking-wider font-semibold text-stone-900"
              >
                <span>Shipping & Returns</span>
                {openAccordion === 'shipping' ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {openAccordion === 'shipping' && (
                <div className="px-4 pb-4 pt-1 text-xs text-stone-600 leading-relaxed space-y-2">
                  <p>
                    All orders are fulfilled promptly and delivered via carbon-neutral express courier. Domestic deliveries arrive within 2-4 business days.
                  </p>
                  <p>
                    Complimentary returns are accepted within 30 days of receipt in original packaging and unworn condition.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
