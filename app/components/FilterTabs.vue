<template>
  <div class="filter-tabs">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      class="filter-tabs__item"
      :class="{ 'filter-tabs__item--active': modelValue === tab.key }"
      @click="$emit('update:modelValue', tab.key)"
    >
      {{ tab.label }}
      <span v-if="tab.count !== undefined" class="filter-tabs__count">{{ tab.count }}</span>
    </button>
  </div>
</template>

<script setup>
defineProps({
  /** Array of tab objects: { key, label, count? } */
  tabs: { type: Array, required: true },
  /** Currently active tab key */
  modelValue: { type: String, required: true },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.filter-tabs {
  display: flex;
  align-items: center;
  gap: 0;
}

.filter-tabs__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted, #a9b2bf);
  background: none;
  border: 1px solid var(--color-border, #26282b);
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
  margin-left: -1px;
}

.filter-tabs__item:first-child {
  border-radius: 8px 0 0 8px;
  margin-left: 0;
}

.filter-tabs__item:last-child {
  border-radius: 0 8px 8px 0;
}

.filter-tabs__item:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.03);
}

.filter-tabs__item--active {
  background: #1a2540;
  color: #ffffff;
  border-color: var(--color-primary, #2468ff);
  z-index: 1;
}

.filter-tabs__count {
  font-size: 11px;
  font-weight: 700;
  color: inherit;
  opacity: 0.7;
}
</style>
