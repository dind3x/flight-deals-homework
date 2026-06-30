<template>
  <div class="page">
    <header class="page-header">
      <div class="page-header-inner">
        <h1 class="page-title">Exclusive Flight Deals</h1>
        <p class="page-subtitle">Book now and save up to 50% — even more with Discount Club</p>
      </div>
    </header>

    <SortBar
      :sort-by="preferences.sortBy"
      :sort-order="preferences.sortOrder"
      :options="sortOptions"
      @change-sort="setSortBy"
      @toggle-order="toggleSortOrder"
    />

    <PreferencesBar />

    <div class="filter-bar">
      <span id="price-filter-heading" class="filter-label">Price range (sale price):</span>
      <div class="filter-inputs" role="group" aria-labelledby="price-filter-heading">
        <label for="min-price-filter" class="visually-hidden">Minimum sale price</label>
        <input
          id="min-price-filter"
          v-model.number="minPrice"
          class="filter-input"
          type="number"
          min="0"
          placeholder="Min"
        />
        <span class="filter-separator" aria-hidden="true">—</span>
        <label for="max-price-filter" class="visually-hidden">Maximum sale price</label>
        <input
          id="max-price-filter"
          v-model.number="maxPrice"
          class="filter-input"
          type="number"
          min="0"
          placeholder="Max"
        />
        <span class="filter-currency">{{ preferences.currency }}</span>
        <button type="button" class="filter-reset-btn" @click="resetFilters">Reset</button>
      </div>
    </div>

    <div class="page-content-wrapper">
      <div class="deals-count">
        Showing <strong>{{ displayedDeals.length }}</strong> of {{ deals?.length ?? 0 }} deals
      </div>

      <div v-if="pending" class="status-message" role="status">
        Loading deals...
      </div>

      <div v-else-if="error" class="status-message status-message--error" role="alert">
        Failed to load deals. Please try again.
      </div>

      <template v-else>
        <div class="deals-list">
          <DealCard v-for="deal in displayedDeals" :key="deal.id" :deal="deal" />
        </div>

        <div v-if="displayedDeals.length === 0" class="status-message" role="status">
          No deals match your price filter.
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  deals,
  pending,
  error,
  preferences,
  sortOptions,
  minPrice,
  maxPrice,
  displayedDeals,
  setSortBy,
  toggleSortOrder,
  resetFilters,
} = useDeals()
</script>
