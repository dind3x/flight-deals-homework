import {
  calculateSavings,
  convertFromEur,
  formatDealPrice,
  formatPrice,
  getSavingsBaseline,
  savingsPercent,
} from '~/utils/price'
import type { FlightDeal } from '~/types/deal'
import { useUserPreferences } from './useUserPreferences'

export function usePricing() {
  const { preferences } = useUserPreferences()
  const currency = computed(() => preferences.value.currency)
  const isDcMember = computed(() => preferences.value.isDcMember)

  function formatDealField(
    deal: FlightDeal,
    field: 'regularPrice' | 'salePrice' | 'dcPrice',
  ): string {
    return formatDealPrice(deal, field, currency.value)
  }

  function getDealSavingsAmount(deal: FlightDeal): number {
    return calculateSavings(deal, isDcMember.value)
  }

  function getDealSavingsPercent(deal: FlightDeal): number {
    const { originalPrice, finalPrice } = getSavingsBaseline(deal, isDcMember.value)
    return savingsPercent(originalPrice, finalPrice)
  }

  function formatDealSavings(deal: FlightDeal): string {
    const amountEur = getDealSavingsAmount(deal)
    const converted = convertFromEur(amountEur, currency.value)
    const formatted = formatPrice(converted, currency.value)
    const { comparisonLabel } = getSavingsBaseline(deal, isDcMember.value)
    return `Save ${formatted} vs ${comparisonLabel}`
  }

  function convertSalePriceForFilter(salePriceEur: number): number {
    return convertFromEur(salePriceEur, currency.value)
  }

  return {
    currency,
    isDcMember,
    formatDealField,
    getDealSavingsAmount,
    getDealSavingsPercent,
    formatDealSavings,
    convertSalePriceForFilter,
    formatPrice,
  }
}
