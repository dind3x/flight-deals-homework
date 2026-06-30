import type { FlightDeal } from '~/types/deal'
import { SORT_OPTIONS } from '~/types/deal'
import { useUserPreferences } from './useUserPreferences'
import { usePricing } from './usePricing'

export function useDeals() {
  const { data: deals, pending, error } = useFetch<FlightDeal[]>('/api/deals')
  const { preferences, setSortBy, toggleSortOrder } = useUserPreferences()
  const { convertSalePriceForFilter } = usePricing()

  const minPrice = ref<number | null>(null)
  const maxPrice = ref<number | null>(null)

  const sortOptions = SORT_OPTIONS

  const sortedDeals = computed(() => {
    if (!deals.value) return []

    const { sortBy, sortOrder } = preferences.value

    return [...deals.value].sort((a, b) => {
      if (sortBy === 'destination') {
        const result = a.destination.localeCompare(b.destination)
        return sortOrder === 'asc' ? result : -result
      }

      const diff = a[sortBy] - b[sortBy]
      return sortOrder === 'asc' ? diff : -diff
    })
  })

  const displayedDeals = computed(() => {
    return sortedDeals.value.filter((deal) => {
      const salePrice = convertSalePriceForFilter(deal.salePrice)

      if (minPrice.value != null && salePrice < minPrice.value) {
        return false
      }
      if (maxPrice.value != null && salePrice > maxPrice.value) {
        return false
      }
      return true
    })
  })

  function resetFilters() {
    minPrice.value = null
    maxPrice.value = null
  }

  watch(
    () => displayedDeals.value.length,
    (count) => {
      if (import.meta.client) {
        document.title = `Flight Deals (${count} available)`
      }
    },
    { immediate: true },
  )

  return {
    deals,
    pending,
    error,
    preferences,
    sortOptions,
    minPrice,
    maxPrice,
    sortedDeals,
    displayedDeals,
    setSortBy,
    toggleSortOrder,
    resetFilters,
  }
}
