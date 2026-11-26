import { useContext } from 'react'
import { ShopConfigContext } from '../context/shopConfigContextInstance'

export function useShopConfig() {
  const context = useContext(ShopConfigContext)
  if (!context) {
    throw new Error('useShopConfig must be used within a ShopConfigProvider')
  }
  return context
}

export { ShopConfigContext }
