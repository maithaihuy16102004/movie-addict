/**
 * Format runtime from minutes to "Xh Ym" format
 */
export function formatRuntime(minutes: number): string {
    if (!Number.isFinite(minutes) || minutes < 0) return '0m'
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours === 0) return `${mins}m`
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
}

/**
 * Format date string to locale date
 */
export function formatDate(dateString: string, locale = 'en-US'): string {
    if (!dateString) return ''
    const date = new Date(dateString)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
}

/**
 * Format rating to display format (e.g., "7.5/10")
 */
export function formatRating(rating: number, max = 10): string {
    if (!Number.isFinite(rating)) return 'N/A'
    return `${rating.toFixed(1)}/${max}`
}

/**
 * Format number with commas (e.g., 1000 -> "1,000")
 */
export function formatNumber(num: number): string {
    if (!Number.isFinite(num)) return '0'
    return num.toLocaleString('en-US')
}

/**
 * Truncate text to specified length with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
    if (!text || text.length <= maxLength) return text
    return `${text.slice(0, maxLength).trim()}...`
}

/**
 * Format currency value
 */
export function formatCurrency(amount: number, currency = 'USD'): string {
    if (!Number.isFinite(amount)) return '$0'
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
    }).format(amount)
}
