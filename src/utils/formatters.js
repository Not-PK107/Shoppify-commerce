/**
 * Format numeric price with currency symbol and decimal formatting
 * @param {string|number} amount
 * @param {string} currencyCode (ISO 4217, e.g., 'USD', 'EUR', 'GBP')
 * @returns {string}
 */
export function formatPrice(amount, currencyCode = 'USD') {
  if (amount === undefined || amount === null || isNaN(Number(amount))) {
    return '$0.00'
  }

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode || 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(amount))
  } catch {
    return `${currencyCode} ${Number(amount).toFixed(2)}`
  }
}

/**
 * Clean Shopify store domain by removing protocols and trailing slashes
 * @param {string} domain
 * @returns {string}
 */
export function cleanStoreDomain(domain) {
  if (!domain) return ''
  return domain
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '')
}

/**
 * Truncate text string with ellipsis
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncateText(text, maxLength = 120) {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength).trim()}...`
}

/**
 * Strips HTML tags for preview texts
 * @param {string} html
 * @returns {string}
 */
export function stripHtml(html) {
  if (!html) return ''
  return html.replace(/<[^>]*>?/gm, '').trim()
}
