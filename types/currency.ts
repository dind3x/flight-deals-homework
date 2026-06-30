export const SUPPORTED_CURRENCIES = ['HUF', 'EUR', 'GBP', 'PLN'] as const

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number]

export interface CurrencyOption {
  code: CurrencyCode
  label: string
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'HUF', label: 'HUF (Ft)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'PLN', label: 'PLN (zł)' },
]

/** Static mock rates: amount in EUR × rate = amount in target currency */
export const EXCHANGE_RATES_FROM_EUR: Record<CurrencyCode, number> = {
  EUR: 1,
  HUF: 395,
  GBP: 0.86,
  PLN: 4.32,
}
