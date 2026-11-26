import { useState, useEffect, useCallback } from 'react'
import { shopifyService } from '../api/shopifyService'
import { useShopConfig } from '../context/ShopConfigContext'

export function useProduct(handle) {
  const { config } = useShopConfig()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProduct = useCallback(async () => {
    if (!handle) {
      setIsLoading(false)
      return
    }

    if (!config.isConfigured) {
      setIsLoading(false)
      setError('Shopify Storefront credentials are not configured.')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const data = await shopifyService.getProductByHandle(handle)
      if (!data) {
        setError(`Product with handle "${handle}" not found.`)
        setProduct(null)
      } else {
        setProduct(data)
      }
    } catch (err) {
      console.error(`Failed to fetch product ${handle}:`, err)
      setError(err.message || 'Failed to load product details.')
      setProduct(null)
    } finally {
      setIsLoading(false)
    }
  }, [handle, config.isConfigured])

  useEffect(() => {
    fetchProduct()
  }, [fetchProduct])

  return {
    product,
    isLoading,
    error,
    refetch: fetchProduct,
  }
}
