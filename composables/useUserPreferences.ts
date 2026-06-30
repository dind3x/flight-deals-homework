import {
  DEFAULT_PREFERENCES,
  LEGACY_SORT_STORAGE_KEY,
  PREFERENCES_STORAGE_KEY,
  type UserPreferences,
} from '~/types/preferences'
import type { CurrencyCode } from '~/types/currency'
import type { DealSortField, SortOrder } from '~/types/deal'

function isDealSortField(value: unknown): value is DealSortField {
  return value === 'salePrice'
    || value === 'dcPrice'
    || value === 'regularPrice'
    || value === 'destination'
}

function isSortOrder(value: unknown): value is SortOrder {
  return value === 'asc' || value === 'desc'
}

function isCurrencyCode(value: unknown): value is CurrencyCode {
  return value === 'HUF' || value === 'EUR' || value === 'GBP' || value === 'PLN'
}

function parseStoredPreferences(raw: string): Partial<UserPreferences> | null {
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return parsed as Partial<UserPreferences>
  } catch {
    return null
  }
}

function loadPreferencesFromStorage(): UserPreferences {
  if (!import.meta.client) {
    return { ...DEFAULT_PREFERENCES }
  }

  const stored = localStorage.getItem(PREFERENCES_STORAGE_KEY)
  if (stored) {
    const parsed = parseStoredPreferences(stored)
    if (parsed) {
      return {
        sortBy: isDealSortField(parsed.sortBy) ? parsed.sortBy : DEFAULT_PREFERENCES.sortBy,
        sortOrder: isSortOrder(parsed.sortOrder) ? parsed.sortOrder : DEFAULT_PREFERENCES.sortOrder,
        currency: isCurrencyCode(parsed.currency) ? parsed.currency : DEFAULT_PREFERENCES.currency,
        isDcMember: typeof parsed.isDcMember === 'boolean' ? parsed.isDcMember : DEFAULT_PREFERENCES.isDcMember,
      }
    }
  }

  const legacy = localStorage.getItem(LEGACY_SORT_STORAGE_KEY)
  if (legacy) {
    const parsed = parseStoredPreferences(legacy)
    if (parsed) {
      return {
        ...DEFAULT_PREFERENCES,
        sortBy: isDealSortField(parsed.sortBy) ? parsed.sortBy : DEFAULT_PREFERENCES.sortBy,
        sortOrder: isSortOrder(parsed.sortOrder) ? parsed.sortOrder : DEFAULT_PREFERENCES.sortOrder,
      }
    }
  }

  return { ...DEFAULT_PREFERENCES }
}

export function useUserPreferences() {
  const preferences = useState<UserPreferences>('user-preferences', () => ({ ...DEFAULT_PREFERENCES }))
  const isHydrated = useState('user-preferences-hydrated', () => false)

  onMounted(() => {
    if (!isHydrated.value) {
      preferences.value = loadPreferencesFromStorage()
      isHydrated.value = true
    }
  })

  watch(
    preferences,
    (value) => {
      if (import.meta.client) {
        localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(value))
      }
    },
    { deep: true },
  )

  function setSortBy(sortBy: DealSortField) {
    if (preferences.value.sortBy === sortBy) {
      toggleSortOrder()
      return
    }

    preferences.value = {
      ...preferences.value,
      sortBy,
      sortOrder: 'asc',
    }
  }

  function toggleSortOrder() {
    preferences.value = {
      ...preferences.value,
      sortOrder: preferences.value.sortOrder === 'asc' ? 'desc' : 'asc',
    }
  }

  function setCurrency(currency: CurrencyCode) {
    preferences.value = { ...preferences.value, currency }
  }

  function setDcMember(isDcMember: boolean) {
    preferences.value = { ...preferences.value, isDcMember }
  }

  return {
    preferences,
    setSortBy,
    toggleSortOrder,
    setCurrency,
    setDcMember,
  }
}
