import type { CurrencyCode } from '~/types/currency'
import { EXCHANGE_RATES_FROM_EUR } from '~/types/currency'
import type { FlightDeal } from '~/types/deal'

export function convertFromEur(amountEur: number, targetCurrency: CurrencyCode): number {
  return amountEur * EXCHANGE_RATES_FROM_EUR[targetCurrency]
}

export function formatPrice(amount: number, currency: CurrencyCode): string {
  const fractionDigits = currency === 'HUF' ? 0 : 2

  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount)
}

export function formatDealPrice(
  deal: FlightDeal,
  field: 'regularPrice' | 'salePrice' | 'dcPrice',
  displayCurrency: CurrencyCode,
): string {
  const amountEur = deal[field]
  const converted = convertFromEur(amountEur, displayCurrency)
  return formatPrice(converted, displayCurrency)
}

export function calculateSavings(deal: FlightDeal, isDcMember: boolean): number {
  if (isDcMember) {
    return deal.salePrice - deal.dcPrice
  }
  return deal.regularPrice - deal.salePrice
}

export function savingsPercent(originalPrice: number, finalPrice: number): number {
  if (originalPrice <= 0) return 0
  return Math.round(((originalPrice - finalPrice) / originalPrice) * 100)
}

export function getSavingsBaseline(deal: FlightDeal, isDcMember: boolean): {
  originalPrice: number
  finalPrice: number
  comparisonLabel: string
} {
  if (isDcMember) {
    return {
      originalPrice: deal.salePrice,
      finalPrice: deal.dcPrice,
      comparisonLabel: 'sale price',
    }
  }

  return {
    originalPrice: deal.regularPrice,
    finalPrice: deal.salePrice,
    comparisonLabel: 'regular price',
  }
}
