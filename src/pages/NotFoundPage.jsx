import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <span className="text-xs font-mono font-semibold text-stone-400 uppercase tracking-widest mb-2">
        404 Error
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 uppercase mb-4">
        Page Not Found
      </h1>
      <p className="text-sm text-stone-500 max-w-md mb-8 leading-relaxed">
        The destination you requested does not exist or has been relocated within our storefront catalog.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 border border-stone-300 hover:bg-stone-50 text-stone-800 text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Explore Catalog</span>
        </Link>
      </div>
    </div>
  )
}
