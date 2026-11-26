import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { useCollections } from '../hooks/useCollections'
import { ProductGrid } from '../components/product/ProductGrid'
import { ErrorState } from '../components/common/ErrorState'

export function ShopPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeQuery, setActiveQuery] = useState('')
  const [sortKey, setSortKey] = useState('RELEVANCE')
  const [reverse, setReverse] = useState(false)

  const { products, pageInfo, isLoading, error, refetch, loadMore } = useProducts({
    first: 24,
    query: activeQuery || null,
    sortKey,
    reverse,
  })

  const { collections } = useCollections({ first: 10 })

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setActiveQuery(searchTerm.trim())
  }

  const handleClearSearch = () => {
    setSearchTerm('')
    setActiveQuery('')
  }

  const handleSortChange = (e) => {
    const val = e.target.value
    switch (val) {
      case 'PRICE_LOW_HIGH':
        setSortKey('PRICE')
        setReverse(false)
        break
      case 'PRICE_HIGH_LOW':
        setSortKey('PRICE')
        setReverse(true)
        break
      case 'TITLE_A_Z':
        setSortKey('TITLE')
        setReverse(false)
        break
      case 'TITLE_Z_A':
        setSortKey('TITLE')
        setReverse(true)
        break
      case 'BEST_SELLING':
        setSortKey('BEST_SELLING')
        setReverse(false)
        break
      case 'RELEVANCE':
      default:
        setSortKey('RELEVANCE')
        setReverse(false)
        break
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header banner */}
      <div className="border-b border-stone-200 pb-8">
        <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-semibold">
          Catalog
        </span>
        <h1 className="font-serif text-4xl font-bold text-stone-900 mt-1 uppercase">
          All Products
        </h1>
        <p className="text-sm text-stone-500 mt-2 max-w-xl">
          Browse our complete selection retrieved live from the Shopify Storefront API.
        </p>

        {/* Collection Filter Pills */}
        {collections && collections.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pt-6 scrollbar-none">
            <span className="text-xs text-stone-400 uppercase tracking-widest font-medium mr-1">
              Collections:
            </span>
            {collections.map((col) => (
              <Link
                key={col.id}
                to={`/collection/${col.handle}`}
                className="shrink-0 px-3 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium rounded-full transition-colors"
              >
                {col.title}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-stone-50 p-4 rounded-lg border border-stone-200">
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search catalog by title, tag, or vendor..."
            className="w-full bg-white border border-stone-300 rounded-sm pl-9 pr-8 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:border-stone-900"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          {searchTerm && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-stone-600">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Sort By:</span>
          </div>
          <select
            onChange={handleSortChange}
            className="bg-white border border-stone-300 rounded-sm px-3 py-2 text-xs font-medium text-stone-800 focus:outline-hidden focus:border-stone-900"
          >
            <option value="RELEVANCE">Relevance</option>
            <option value="PRICE_LOW_HIGH">Price: Low to High</option>
            <option value="PRICE_HIGH_LOW">Price: High to Low</option>
            <option value="TITLE_A_Z">Alphabetical: A-Z</option>
            <option value="TITLE_Z_A">Alphabetical: Z-A</option>
            <option value="BEST_SELLING">Best Selling</option>
          </select>
        </div>
      </div>

      {/* Active Search Filter Badge */}
      {activeQuery && (
        <div className="flex items-center gap-2 text-xs text-stone-600">
          <span>Results for: <strong>"{activeQuery}"</strong></span>
          <button
            type="button"
            onClick={handleClearSearch}
            className="text-stone-900 underline font-medium hover:text-stone-600"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Products Display */}
      {error ? (
        <ErrorState
          title="Could not retrieve products"
          message={error}
          onRetry={() => refetch()}
        />
      ) : (
        <ProductGrid
          products={products}
          isLoading={isLoading}
          emptyTitle="No products match your search"
          emptyDescription="Try adjusting your keywords or clearing the active search filter."
        />
      )}

      {/* Load More Pagination */}
      {pageInfo?.hasNextPage && (
        <div className="text-center pt-8">
          <button
            type="button"
            onClick={loadMore}
            disabled={isLoading}
            className="inline-flex items-center px-8 py-3 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-300 text-white text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors"
          >
            {isLoading ? 'Loading More...' : 'Load More Products'}
          </button>
        </div>
      )}
    </div>
  )
}
