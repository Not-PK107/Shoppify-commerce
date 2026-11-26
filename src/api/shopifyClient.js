import { cleanStoreDomain } from '../utils/formatters'

/**
 * Get the active Shopify configuration from environment variables
 */
export function getShopifyConfig() {
  const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || ''
  const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN || ''
  const apiVersion = import.meta.env.VITE_SHOPIFY_API_VERSION || '2026-10'

  const cleanDomain = cleanStoreDomain(domain)
  const isConfigured = Boolean(
    cleanDomain &&
    token &&
    !cleanDomain.includes('your-store-name') &&
    !token.includes('your_storefront_access_token')
  )

  return {
    domain: cleanDomain,
    token: token.trim(),
    apiVersion: apiVersion.trim() || '2026-10',
    isConfigured,
    rawDomain: domain,
  }
}

/**
 * Validates whether Shopify credentials are ready for requests
 */
export function validateShopifyConfig() {
  const config = getShopifyConfig()

  if (!config.domain) {
    throw new Error(
      'Shopify Store Domain is not configured. Please set VITE_SHOPIFY_STORE_DOMAIN in your .env file.'
    )
  }

  if (!config.token) {
    throw new Error(
      'Shopify Storefront Access Token is not configured. Please set VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN in your .env file.'
    )
  }

  return config
}

/**
 * Executes a GraphQL query or mutation against Shopify Storefront API version 2026-10
 *
 * @param {string} query - GraphQL query/mutation document string
 * @param {object} variables - Variables object
 * @returns {Promise<any>}
 */
export async function shopifyFetch({ query, variables = {} }) {
  const config = validateShopifyConfig()
  const endpoint = `https://${config.domain}/api/${config.apiVersion}/graphql.json`

  const headers = {
    'Content-Type': 'application/json',
    'X-Shopify-Storefront-Access-Token': config.token,
    Accept: 'application/json',
  }

  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query, variables }),
    })
  } catch (networkError) {
    console.error('Shopify API Network Error:', networkError)
    throw new Error(
      `Network connection to Shopify failed (${config.domain}). Check internet access and verify the domain name.`,
      { cause: networkError }
    )
  }

  if (!response.ok) {
    let errorDetail
    try {
      const errJson = await response.json()
      errorDetail = JSON.stringify(errJson)
    } catch {
      errorDetail = await response.text()
    }

    if (response.status === 401 || response.status === 403) {
      throw new Error(
        `Shopify Authentication Failed (HTTP ${response.status}). Verify that VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN is a valid Storefront API token with access to Storefront API ${config.apiVersion}.`
      )
    }

    if (response.status === 404) {
      throw new Error(
        `Shopify Endpoint Not Found (HTTP 404). Verify that store domain "${config.domain}" exists and that Storefront API ${config.apiVersion} is supported.`
      )
    }

    throw new Error(`Shopify API error (HTTP ${response.status}): ${errorDetail}`)
  }

  const json = await response.json()

  if (json.errors && json.errors.length > 0) {
    const errorMessages = json.errors.map((e) => e.message).join('; ')
    console.error('Shopify GraphQL Errors:', json.errors)
    throw new Error(`Shopify GraphQL Error: ${errorMessages}`)
  }

  return json.data
}
