import dayjs from 'dayjs'

export const LOW_STOCK_LEVEL = 5 // later: read from Settings

export const isExpired = (p) =>
  !!p.expiryDate && dayjs(p.expiryDate).isBefore(dayjs(), 'day')

export const isLowStock = (p) => p.qty > 0 && p.qty <= LOW_STOCK_LEVEL

export const daysToExpiry = (p) =>
  p.expiryDate ? dayjs(p.expiryDate).diff(dayjs(), 'day') : null

// expired wins over everything, then out, then low
export const stockStatus = (p) => {
  if (isExpired(p)) return 'expired'
  if (p.qty === 0) return 'out'
  if (isLowStock(p)) return 'low'
  return 'ok'
}