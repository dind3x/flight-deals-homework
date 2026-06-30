<template>
  <div class="deal-card">
    <div class="deal-card-image-wrapper">
      <img
        class="deal-card-image"
        :src="deal.image"
        :alt="deal.destination"
        loading="lazy"
      />
      <div class="deal-card-badge">SALE</div>
      <div class="deal-card-percent-badge">-{{ savingsPercent }}%</div>
    </div>

    <div class="deal-card-body">
      <h2 class="deal-card-destination">{{ deal.destination }}</h2>
      <div class="deal-card-prices">
        <div class="price-row">
          <span class="price-label">Regular</span>
          <span class="price-value price-regular">{{ formatDealField(deal, 'regularPrice') }}</span>
        </div>

        <div class="price-row">
          <span class="price-label">Sale</span>
          <span class="price-value price-sale">{{ formatDealField(deal, 'salePrice') }}</span>
        </div>

        <div class="price-row price-row--dc">
          <span class="price-label price-label--dc">✦ DC</span>
          <span class="price-value price-dc">{{ formatDealField(deal, 'dcPrice') }}</span>
        </div>
      </div>

      <div class="deal-card-savings">
        {{ formatDealSavings(deal) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FlightDeal } from '~/types/deal'

const props = defineProps<{
  deal: FlightDeal
}>()

const { formatDealField, formatDealSavings, getDealSavingsPercent } = usePricing()

const savingsPercent = computed(() => getDealSavingsPercent(props.deal))
</script>
