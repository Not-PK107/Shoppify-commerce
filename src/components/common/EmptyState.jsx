import { PackageOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

export function EmptyState({
  icon: Icon = PackageOpen,
  title = 'No items found',
  description = 'We could not find anything matching your criteria.',
  actionText = 'Explore Products',
  actionTo = '/shop',
  onAction = null,
}) {
  return (
    <div className="text-center py-16 px-4 max-w-md mx-auto">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-stone-900 mb-2">{title}</h3>
      <p className="text-sm text-stone-500 mb-6 leading-relaxed">{description}</p>
      {onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center justify-center px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-widest font-medium rounded-sm transition-colors"
        >
          {actionText}
        </button>
      ) : actionTo ? (
        <Link
          to={actionTo}
          className="inline-flex items-center justify-center px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-widest font-medium rounded-sm transition-colors"
        >
          {actionText}
        </Link>
      ) : null}
    </div>
  )
}
