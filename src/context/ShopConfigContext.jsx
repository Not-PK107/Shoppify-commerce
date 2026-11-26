import { useState, useEffect, useCallback } from 'react'
import { getShopifyConfig } from '../api/shopifyClient'
import { shopifyService } from '../api/shopifyService'
import { ShopConfigContext } from './shopConfigContextInstance'

export function ShopConfigProvider({ children }) {
  const [config, setConfig] = useState(() => getShopifyConfig())
  const [connectionStatus, setConnectionStatus] = useState({
    tested: false,
    isConnected: false,
    shop: null,
    error: null,
  })

  // Refresh config state
  const refreshConfig = useCallback(() => {
    const current = getShopifyConfig()
    setConfig(current)
    return current
  }, [])

  // Test connection to Shopify with active configuration
  const testConnection = useCallback(async () => {
    try {
      const shop = await shopifyService.verifyConnection()
      setConnectionStatus({
        tested: true,
        isConnected: true,
        shop,
        error: null,
      })
      return { success: true, shop }
    } catch (err) {
      setConnectionStatus({
        tested: true,
        isConnected: false,
        shop: null,
        error: err.message || 'Connection failed',
      })
      return { success: false, error: err.message }
    }
  }, [])

  // Test connection on mount if configured
  useEffect(() => {
    if (config.isConfigured && !connectionStatus.tested) {
      testConnection().catch(() => {})
    }
  }, [config.isConfigured, connectionStatus.tested, testConnection])

  const value = {
    config,
    connectionStatus,
    refreshConfig,
    testConnection,
  }

  return <ShopConfigContext.Provider value={value}>{children}</ShopConfigContext.Provider>
}

export { useShopConfig, ShopConfigContext } from '../hooks/useShopConfig'
