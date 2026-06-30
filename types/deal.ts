import type { CurrencyCode } from './currency'

export interface FlightDeal {
  id: number
  destination: string
  image: string
  regularPrice: number
  salePrice: number
  dcPrice: number
  currency: CurrencyCode
}

export type DealSortField = 'salePrice' | 'dcPrice' | 'regularPrice' | 'destination'

export type SortOrder = 'asc' | 'desc'

export interface SortOption {
  value: DealSortField
  label: string
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'salePrice', label: 'Sale Price' },
  { value: 'dcPrice', label: 'DC Price' },
  { value: 'regularPrice', label: 'Regular Price' },
  { value: 'destination', label: 'Destination' },
]
