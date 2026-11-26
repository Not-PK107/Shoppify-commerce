import { useState, useEffect, useCallback } from 'react'
import { shopifyService } from '../api/shopifyService'
import { useShopConfig } from '../context/ShopConfigContext'

export function useCollections({ first = 10 } = {}) {
  const { config } = useShopConfig()
  const [collections, setCollections] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchCollections = useCallback(async () => {
    if (!config.isConfigured) {
      setCollections([])
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const data = await shopifyService.getCollections({ first })
      setCollections(data || [])
    } catch (err) {
      console.error('Failed to fetch collections:', err)
      setError(err.message || 'Failed to load collections.')
      setCollections([])
    } finally {
      setIsLoading(false)
    }
  }, [config.isConfigured, first])

  useEffect(() => {
    fetchCollections()
  }, [fetchCollections])

  return {
    collections,
    isLoading,
    error,
    refetch: fetchCollections,
  }
}
