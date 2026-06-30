<template>
  <div class="preferences-bar">
    <label for="currency-select" class="preferences-label">Currency:</label>
    <select
      id="currency-select"
      class="currency-select"
      :value="preferences.currency"
      @change="onCurrencyChange"
    >
      <option
        v-for="option in currencyOptions"
        :key="option.code"
        :value="option.code"
      >
        {{ option.label }}
      </option>
    </select>

    <span class="preferences-label">User type:</span>
    <div class="user-type-options">
      <button
        type="button"
        class="user-type-btn"
        :class="{ 'user-type-btn--active': !preferences.isDcMember }"
        :aria-pressed="!preferences.isDcMember"
        @click="setDcMember(false)"
      >
        Regular
      </button>
      <button
        type="button"
        class="user-type-btn"
        :class="{ 'user-type-btn--active': preferences.isDcMember }"
        :aria-pressed="preferences.isDcMember"
        @click="setDcMember(true)"
      >
        Discount Club
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CURRENCY_OPTIONS } from '~/types/currency'
import type { CurrencyCode } from '~/types/currency'

const { preferences, setCurrency, setDcMember } = useUserPreferences()

const currencyOptions = CURRENCY_OPTIONS

function onCurrencyChange(event: Event) {
  const target = event.target
  if (!(target instanceof HTMLSelectElement)) return
  setCurrency(target.value as CurrencyCode)
}
</script>
