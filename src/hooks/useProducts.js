import { useState, useEffect, useCallback } from 'react'
import { shopifyService } from '../api/shopifyService'
import { useShopConfig } from '../context/ShopConfigContext'

export function useProducts({
  first = 24,
  query = null,
  sortKey = 'RELEVANCE',
  reverse = false,
  autoFetch = true,
} = {}) {
  const { config } = useShopConfig()
  const [products, setProducts] = useState([])
  const [pageInfo, setPageInfo] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchProducts = useCallback(
    async (options = {}) => {
      if (!config.isConfigured) {
        setProducts([])
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const result = await shopifyService.getProducts({
          first: options.first || first,
          after: options.after || null,
          query: options.query !== undefined ? options.query : query,
          sortKey: options.sortKey || sortKey,
          reverse: options.reverse !== undefined ? options.reverse : reverse,
        })

        if (options.after) {
          // Append for infinite scroll or "load more"
          setProducts((prev) => [...prev, ...result.products])
        } else {
          setProducts(result.products)
        }

        setPageInfo(result.pageInfo)
      } catch (err) {
        console.error('Failed to fetch products:', err)
        setError(err.message || 'Failed to load products from Shopify.')
        setProducts([])
      } finally {
        setIsLoading(false)
      }
    },
    [config.isConfigured, first, query, sortKey, reverse]
  )

  useEffect(() => {
    if (autoFetch) {
      fetchProducts()
    }
  }, [autoFetch, fetchProducts])

  const loadMore = useCallback(() => {
    if (pageInfo?.hasNextPage && pageInfo?.endCursor) {
      fetchProducts({ after: pageInfo.endCursor })
    }
  }, [pageInfo, fetchProducts])

  return {
    products,
    pageInfo,
    isLoading,
    error,
    refetch: fetchProducts,
    loadMore,
  }
}
