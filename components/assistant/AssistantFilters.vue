<script setup lang="ts">
import type { Filters } from "~/types/assistant"

const filters = defineModel<Filters>("filters", { required: true })

const arrayToText = (values?: string[]) => (values && values.length ? values.join(", ") : "")
const textToArray = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)

const channelsText = computed({
  get: () => arrayToText(filters.value.channels),
  set: (value) => {
    filters.value.channels = textToArray(value)
  },
})

const brandText = computed({
  get: () => arrayToText(filters.value.brand),
  set: (value) => {
    filters.value.brand = textToArray(value)
  },
})

const categoriesText = computed({
  get: () => arrayToText(filters.value.idCategories),
  set: (value) => {
    filters.value.idCategories = textToArray(value)
  },
})

const productsText = computed({
  get: () => arrayToText(filters.value.products),
  set: (value) => {
    filters.value.products = textToArray(value)
  },
})
</script>

<template>
  <section class="assistant-card">
    <header class="assistant-card__header">
      <h2>Applied filters</h2>
    </header>

    <div class="assistant-filters">
      <label>
        Retailer
        <input v-model="filters.retailer" type="text" />
      </label>

      <label>
        Analysis start
        <input v-model="filters.analysisStartDate" type="date" />
      </label>

      <label>
        Analysis end
        <input v-model="filters.analysisEndDate" type="date" />
      </label>

      <label>
        Comparison start
        <input v-model="filters.comparisonStartDate" type="date" />
      </label>

      <label>
        Comparison end
        <input v-model="filters.comparisonEndDate" type="date" />
      </label>

      <label>
        Channels
        <input v-model="channelsText" type="text" placeholder="WEB, INSTORE" />
      </label>

      <label class="assistant-checkbox">
        <input v-model="filters.includeReturns" type="checkbox" />
        Include returns
      </label>

      <label>
        Brands
        <input v-model="brandText" type="text" placeholder="Aurora, Sunshine" />
      </label>

      <label>
        Categories
        <input v-model="categoriesText" type="text" placeholder="Snacks, Beverages" />
      </label>

      <label>
        Products
        <input v-model="productsText" type="text" placeholder="SKU-123, SKU-456" />
      </label>

      <label>
        Limit
        <input v-model.number="filters.limit" type="number" min="1" />
      </label>
    </div>
  </section>
</template>

<style scoped>
.assistant-card {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  background: #fff;
}
.assistant-card__header {
  margin-bottom: 12px;
}
.assistant-filters {
  display: grid;
  gap: 10px;
}
.assistant-filters label {
  display: grid;
  gap: 6px;
  font-size: 13px;
  color: #1f2937;
}
.assistant-filters input[type="text"],
.assistant-filters input[type="date"],
.assistant-filters input[type="number"] {
  border: 1px solid #cbd5f5;
  border-radius: 8px;
  padding: 6px 8px;
}
.assistant-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
