import type { CurrencyCode } from './currency'
import type { DealSortField, SortOrder } from './deal'

export interface UserPreferences {
  sortBy: DealSortField
  sortOrder: SortOrder
  currency: CurrencyCode
  isDcMember: boolean
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  sortBy: 'salePrice',
  sortOrder: 'asc',
  currency: 'EUR',
  isDcMember: false,
}

export const PREFERENCES_STORAGE_KEY = 'flight-deals-preferences'
export const LEGACY_SORT_STORAGE_KEY = 'deals-sort'
