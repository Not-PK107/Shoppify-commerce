import { shopifyFetch } from './shopifyClient'
import {
  GET_PRODUCTS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_PRODUCT_BY_ID_QUERY,
  GET_COLLECTIONS_QUERY,
  GET_COLLECTION_BY_HANDLE_QUERY,
  GET_CART_QUERY,
  GET_SHOP_INFO_QUERY,
} from './shopifyQueries'
import {
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  CART_LINES_REMOVE_MUTATION,
  CART_BUYER_IDENTITY_UPDATE_MUTATION,
} from './shopifyMutations'

export const shopifyService = {
  /**
   * Check connection and get shop metadata
   */
  async verifyConnection() {
    const data = await shopifyFetch({
      query: GET_SHOP_INFO_QUERY,
    })
    return data?.shop || null
  },

  /**
   * Fetch paginated products with optional filtering and sorting
   */
  async getProducts({
    first = 24,
    after = null,
    query = null,
    sortKey = 'RELEVANCE',
    reverse = false,
  } = {}) {
    const data = await shopifyFetch({
      query: GET_PRODUCTS_QUERY,
      variables: { first, after, query, sortKey, reverse },
    })

    const edges = data?.products?.edges || []
    const products = edges.map((edge) => edge.node)
    const pageInfo = data?.products?.pageInfo || {}

    return {
      products,
      pageInfo,
    }
  },

  /**
   * Fetch single product by handle
   */
  async getProductByHandle(handle) {
    if (!handle) throw new Error('Product handle is required')

    const data = await shopifyFetch({
      query: GET_PRODUCT_BY_HANDLE_QUERY,
      variables: { handle },
    })

    return data?.product || null
  },

  /**
   * Fetch single product by ID
   */
  async getProductById(id) {
    if (!id) throw new Error('Product ID is required')

    const data = await shopifyFetch({
      query: GET_PRODUCT_BY_ID_QUERY,
      variables: { id },
    })

    return data?.product || null
  },

  /**
   * Fetch list of collections
   */
  async getCollections({ first = 20 } = {}) {
    const data = await shopifyFetch({
      query: GET_COLLECTIONS_QUERY,
      variables: { first },
    })

    const edges = data?.collections?.edges || []
    return edges.map((edge) => edge.node)
  },

  /**
   * Fetch a single collection by handle with its products
   */
  async getCollectionByHandle(
    handle,
    { first = 24, after = null, sortKey = 'RELEVANCE', reverse = false } = {}
  ) {
    if (!handle) throw new Error('Collection handle is required')

    const data = await shopifyFetch({
      query: GET_COLLECTION_BY_HANDLE_QUERY,
      variables: { handle, first, after, sortKey, reverse },
    })

    const collection = data?.collection
    if (!collection) return null

    const edges = collection?.products?.edges || []
    const products = edges.map((edge) => edge.node)

    return {
      ...collection,
      products,
      pageInfo: collection?.products?.pageInfo || {},
    }
  },

  /**
   * Retrieve cart by Cart ID
   */
  async getCart(cartId) {
    if (!cartId) return null

    try {
      const data = await shopifyFetch({
        query: GET_CART_QUERY,
        variables: { id: cartId },
      })
      return data?.cart || null
    } catch (err) {
      console.warn('Error fetching cart:', err)
      return null
    }
  },

  /**
   * Create a new shopping cart
   * @param {Array<{ merchandiseId: string, quantity: number }>} lines
   * @param {object|null} buyerIdentity - Optional buyer identity for customer association
   */
  async createCart(lines = [], buyerIdentity = null) {
    const input = {}
    if (lines.length > 0) {
      input.lines = lines.map((l) => ({
        merchandiseId: l.merchandiseId,
        quantity: Math.max(1, parseInt(l.quantity, 10) || 1),
      }))
    }
    if (buyerIdentity) {
      input.buyerIdentity = buyerIdentity
    }

    const data = await shopifyFetch({
      query: CART_CREATE_MUTATION,
      variables: { input },
    })

    const payload = data?.cartCreate
    if (payload?.userErrors && payload.userErrors.length > 0) {
      const msg = payload.userErrors.map((e) => e.message).join('; ')
      throw new Error(`Cart creation error: ${msg}`)
    }

    return payload?.cart || null
  },

  /**
   * Add lines to an existing cart
   * @param {string} cartId
   * @param {Array<{ merchandiseId: string, quantity: number }>} lines
   */
  async addCartLines(cartId, lines) {
    if (!cartId) throw new Error('Cart ID is required')
    if (!lines || lines.length === 0) throw new Error('Lines are required')

    const formattedLines = lines.map((l) => ({
      merchandiseId: l.merchandiseId,
      quantity: Math.max(1, parseInt(l.quantity, 10) || 1),
    }))

    const data = await shopifyFetch({
      query: CART_LINES_ADD_MUTATION,
      variables: { cartId, lines: formattedLines },
    })

    const payload = data?.cartLinesAdd
    if (payload?.userErrors && payload.userErrors.length > 0) {
      const msg = payload.userErrors.map((e) => e.message).join('; ')
      throw new Error(`Add to cart error: ${msg}`)
    }

    return payload?.cart || null
  },

  /**
   * Update lines in an existing cart
   * @param {string} cartId
   * @param {Array<{ id: string, quantity: number }>} lines
   */
  async updateCartLines(cartId, lines) {
    if (!cartId) throw new Error('Cart ID is required')
    if (!lines || lines.length === 0) return null

    const formattedLines = lines.map((l) => ({
      id: l.id,
      quantity: Math.max(0, parseInt(l.quantity, 10) || 0),
    }))

    const data = await shopifyFetch({
      query: CART_LINES_UPDATE_MUTATION,
      variables: { cartId, lines: formattedLines },
    })

    const payload = data?.cartLinesUpdate
    if (payload?.userErrors && payload.userErrors.length > 0) {
      const msg = payload.userErrors.map((e) => e.message).join('; ')
      throw new Error(`Update cart error: ${msg}`)
    }

    return payload?.cart || null
  },

  /**
   * Remove lines from an existing cart
   * @param {string} cartId
   * @param {Array<string>} lineIds
   */
  async removeCartLines(cartId, lineIds) {
    if (!cartId) throw new Error('Cart ID is required')
    if (!lineIds || lineIds.length === 0) return null

    const data = await shopifyFetch({
      query: CART_LINES_REMOVE_MUTATION,
      variables: { cartId, lineIds },
    })

    const payload = data?.cartLinesRemove
    if (payload?.userErrors && payload.userErrors.length > 0) {
      const msg = payload.userErrors.map((e) => e.message).join('; ')
      throw new Error(`Remove cart item error: ${msg}`)
    }

    return payload?.cart || null
  },

  /**
   * Associate or update customer/buyer identity on an existing cart
   * Ready for customer authentication integration
   * @param {string} cartId
   * @param {object} buyerIdentity - { customerAccessToken, email, phone, countryCode }
   */
  async updateCartBuyerIdentity(cartId, buyerIdentity) {
    if (!cartId) throw new Error('Cart ID is required')
    if (!buyerIdentity) throw new Error('Buyer identity is required')

    const data = await shopifyFetch({
      query: CART_BUYER_IDENTITY_UPDATE_MUTATION,
      variables: { cartId, buyerIdentity },
    })

    const payload = data?.cartBuyerIdentityUpdate
    if (payload?.userErrors && payload.userErrors.length > 0) {
      const msg = payload.userErrors.map((e) => e.message).join('; ')
      throw new Error(`Cart buyer identity update error: ${msg}`)
    }

    return payload?.cart || null
  },
}
