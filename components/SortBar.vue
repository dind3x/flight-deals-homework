<template>
  <div class="sort-bar">
    <div class="sort-bar-container">
      <span class="sort-label">Sort by:</span>
      <div class="sort-options">
        <button
          v-for="option in options"
          :key="option.value"
          type="button"
          class="sort-btn"
          :class="{ 'sort-btn--active': sortBy === option.value }"
          :aria-pressed="sortBy === option.value"
          @click="emit('change-sort', option.value)"
        >
          {{ option.label }}
        </button>
      </div>

      <button type="button" class="sort-order-btn" @click="emit('toggle-order')">
        {{ sortOrder === 'asc' ? '↑ Asc' : '↓ Desc' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { DealSortField, SortOption, SortOrder } from '~/types/deal'

defineProps<{
  sortBy: DealSortField
  sortOrder: SortOrder
  options: SortOption[]
}>()

const emit = defineEmits<{
  'change-sort': [value: DealSortField]
  'toggle-order': []
}>()
</script>
