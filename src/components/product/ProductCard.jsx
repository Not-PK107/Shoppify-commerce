import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Check, Eye } from 'lucide-react'
import { formatPrice } from '../../utils/formatters'
import { useCart } from '../../context/CartContext'

export function ProductCard({ product }) {
  const { addToCart, isLoading } = useCart()
  const [isAdding, setIsAdding] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  if (!product) return null

  const firstVariant = product.variants?.edges?.[0]?.node
  const hasMultipleVariants = (product.variants?.edges?.length || 0) > 1
  const isAvailable = product.availableForSale && Boolean(firstVariant?.availableForSale)

  // Images
  const images = product.images?.edges?.map((e) => e.node) || []
  const primaryImage = product.featuredImage || images[0] || null
  const secondaryImage = images[1] || null

  // Prices
  const price = product.priceRange?.minVariantPrice || firstVariant?.price || { amount: '0', currencyCode: 'USD' }
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice || firstVariant?.compareAtPrice

  const hasDiscount =
    compareAtPrice &&
    Number(compareAtPrice.amount) > Number(price.amount)

  const handleQuickAdd = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!firstVariant?.id || !isAvailable) return

    setIsAdding(true)
    try {
      await addToCart(firstVariant.id, 1, {
        title: product.title,
        openDrawer: true,
      })
    } catch {
      // Error handled by CartContext notify
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div
      className="group flex flex-col h-full bg-white transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 rounded-sm mb-4">
        <Link to={`/product/${product.handle}`} className="block w-full h-full">
          {primaryImage ? (
            <img
              src={isHovered && secondaryImage ? secondaryImage.url : primaryImage.url}
              alt={primaryImage.altText || product.title}
              className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs uppercase tracking-wider">
              No Image Available
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
          {!isAvailable && (
            <span className="bg-stone-900/90 backdrop-blur-xs text-white text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-xs">
              Sold Out
            </span>
          )}
          {hasDiscount && isAvailable && (
            <span className="bg-amber-600 text-white text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-xs">
              Sale
            </span>
          )}
        </div>

        {/* Hover Action Bar */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
          {hasMultipleVariants ? (
            <Link
              to={`/product/${product.handle}`}
              className="w-full bg-white/95 backdrop-blur-xs hover:bg-stone-900 hover:text-white text-stone-900 text-xs uppercase tracking-widest font-semibold py-2.5 px-3 rounded-xs shadow-md flex items-center justify-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Select Options</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!isAvailable || isLoading || isAdding}
              className="w-full bg-stone-900/95 backdrop-blur-xs hover:bg-stone-900 text-white disabled:bg-stone-300 text-xs uppercase tracking-widest font-semibold py-2.5 px-3 rounded-xs shadow-md flex items-center justify-center gap-1.5 transition-colors disabled:cursor-not-allowed"
            >
              {isAdding ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAvailable ? 'Quick Add' : 'Unavailable'}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-grow">
        {product.vendor && (
          <span className="text-[11px] uppercase tracking-widest text-stone-400 font-medium mb-1">
            {product.vendor}
          </span>
        )}

        <h3 className="font-serif text-base font-medium text-stone-900 mb-1 group-hover:text-stone-600 transition-colors line-clamp-1">
          <Link to={`/product/${product.handle}`}>{product.title}</Link>
        </h3>

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-sm font-semibold text-stone-950">
            {formatPrice(price.amount, price.currencyCode)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-stone-400 line-through">
              {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
