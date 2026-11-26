import { Plus, Minus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/formatters'
import { useCart } from '../../context/CartContext'

export function CartItem({ line }) {
  const { updateQuantity, removeFromCart, isLoading, closeCart } = useCart()

  if (!line || !line.merchandise) return null

  const merchandise = line.merchandise
  const product = merchandise.product || {}
  const image = merchandise.image || { url: '', altText: product.title }
  const price = merchandise.price || { amount: '0', currencyCode: 'USD' }
  const lineTotal = line.cost?.totalAmount || {
    amount: (Number(price.amount) * line.quantity).toString(),
    currencyCode: price.currencyCode,
  }

  const handleDecrease = () => {
    if (line.quantity <= 1) {
      removeFromCart(line.id)
    } else {
      updateQuantity(line.id, line.quantity - 1)
    }
  }

  const handleIncrease = () => {
    updateQuantity(line.id, line.quantity + 1)
  }

  return (
    <div className="flex gap-4 py-4 border-b border-stone-100 last:border-b-0">
      {/* Product Image */}
      <Link
        to={`/product/${product.handle}`}
        onClick={closeCart}
        className="w-20 h-24 bg-stone-100 shrink-0 rounded-sm overflow-hidden border border-stone-200/60"
      >
        {image.url ? (
          <img
            src={image.url}
            alt={image.altText || product.title || 'Product'}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs">
            No image
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/product/${product.handle}`}
              onClick={closeCart}
              className="text-sm font-medium text-stone-900 hover:text-stone-700 transition-colors line-clamp-1"
            >
              {product.title || 'Product'}
            </Link>
            <span className="text-sm font-medium text-stone-900 shrink-0">
              {formatPrice(lineTotal.amount, lineTotal.currencyCode)}
            </span>
          </div>

          {/* Variant title / options */}
          {merchandise.title && merchandise.title !== 'Default Title' && (
            <p className="text-xs text-stone-500 mt-0.5">{merchandise.title}</p>
          )}

          <p className="text-xs text-stone-400 mt-0.5">
            {formatPrice(price.amount, price.currencyCode)} each
          </p>
        </div>

        {/* Stepper & Remove */}
        <div className="flex items-center justify-between pt-2">
          {/* Quantity stepper */}
          <div className="flex items-center border border-stone-200 rounded-sm">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={isLoading}
              className="p-1.5 text-stone-600 hover:text-stone-950 disabled:opacity-40 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 text-xs font-semibold text-stone-800 select-none min-w-[24px] text-center">
              {line.quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={isLoading}
              className="p-1.5 text-stone-600 hover:text-stone-950 disabled:opacity-40 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Remove button */}
          <button
            type="button"
            onClick={() => removeFromCart(line.id)}
            disabled={isLoading}
            className="text-stone-400 hover:text-red-600 p-1 transition-colors disabled:opacity-40"
            aria-label="Remove item from bag"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
