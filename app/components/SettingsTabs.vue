<template>
  <div class="settings-tabs">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      class="settings-tabs__item"
      :class="{ 'settings-tabs__item--active': modelValue === tab.key }"
      @click="$emit('update:modelValue', tab.key)"
    >
      <UIcon :name="tab.icon" class="settings-tabs__icon" />
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  /** Array of tab objects: { key, label, icon } */
  tabs: { type: Array, required: true },
  /** Currently active tab key */
  modelValue: { type: String, required: true },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.settings-tabs {
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--color-border, #26282b);
}

.settings-tabs__item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted, #a9b2bf);
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;
  white-space: nowrap;
}

.settings-tabs__item:hover {
  color: #ffffff;
}

.settings-tabs__item--active {
  color: var(--color-primary, #2468ff);
  border-bottom-color: var(--color-primary, #2468ff);
}

.settings-tabs__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}
</style>
