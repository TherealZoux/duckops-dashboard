<template>
  <div class="quick-export">
    <div class="quick-export__header">
      <UIcon name="i-lucide-download" class="w-5 h-5 text-white" />
      <h3 class="quick-export__title">Quick Export</h3>
    </div>

    <div class="quick-export__list">
      <div
        v-for="item in items"
        :key="item.label"
        class="quick-export__item"
      >
        <div class="quick-export__icon-wrap" :style="{ background: item.iconBg || 'rgba(36, 104, 255, 0.1)' }">
          <UIcon :name="item.icon || 'i-lucide-file-text'" class="w-4 h-4" :style="{ color: item.iconColor || '#2468ff' }" />
        </div>
        <div class="quick-export__info">
          <span class="quick-export__label">{{ item.label }}</span>
          <span class="quick-export__meta">{{ item.meta }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  /**
   * Array of export items:
   * [{ label, meta, icon?, iconBg?, iconColor? }]
   */
  items: { type: Array, required: true },
})
</script>

<style scoped>
.quick-export {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
  padding: 20px;
}

.quick-export__header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.quick-export__title {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.quick-export__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.quick-export__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
}

.quick-export__item:hover {
  background: rgba(255, 255, 255, 0.03);
}

.quick-export__icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.quick-export__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.quick-export__label {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.quick-export__meta {
  font-size: 11px;
  color: var(--color-muted, #a9b2bf);
}
</style>
