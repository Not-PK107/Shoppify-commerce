import { ProductCard } from './ProductCard'
import { ProductGridSkeleton } from '../common/Loader'
import { EmptyState } from '../common/EmptyState'

export function ProductGrid({
  products = [],
  isLoading = false,
  emptyTitle = 'No products found',
  emptyDescription = 'There are currently no products available in this catalog.',
}) {
  if (isLoading && products.length === 0) {
    return <ProductGridSkeleton count={8} />
  }

  if (!isLoading && products.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
