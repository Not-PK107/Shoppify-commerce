export function ProductCardSkeleton() {
  return (
    <div className="group animate-pulse">
      <div className="w-full aspect-[3/4] bg-stone-200 rounded-sm mb-4"></div>
      <div className="h-3 bg-stone-200 rounded w-1/3 mb-2"></div>
      <div className="h-4 bg-stone-200 rounded w-3/4 mb-3"></div>
      <div className="h-4 bg-stone-200 rounded w-1/4"></div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-3',
  }

  return (
    <div
      className={`animate-spin rounded-full border-stone-300 border-t-stone-900 ${
        sizes[size] || sizes.md
      } ${className}`}
      role="status"
      aria-label="Loading"
    ></div>
  )
}

export function PageLoader({ message = 'Loading...' }) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center py-24">
      <Spinner size="lg" />
      <p className="text-sm text-stone-500 font-medium tracking-wide mt-4 uppercase">
        {message}
      </p>
    </div>
  )
}
