<template>
  <div class="info-banner" :style="{ borderLeftColor: accentColor }">
    <div class="info-banner__icon-wrap" :style="{ color: accentColor }">
      <UIcon :name="icon" class="info-banner__icon" />
    </div>
    <div class="info-banner__content">
      <h4 class="info-banner__title" :style="{ color: accentColor }">{{ title }}</h4>
      <p class="info-banner__desc">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  /** Banner title */
  title: { type: String, required: true },
  /** Banner description */
  description: { type: String, default: '' },
  /** Icon name */
  icon: { type: String, default: 'i-lucide-info' },
  /** Accent color for left border and icon */
  accentColor: { type: String, default: '#3b82f6' },
})
</script>

<style scoped>
.info-banner {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 20px;
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-left: 3px solid;
  border-radius: 10px;
}

.info-banner__icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.info-banner__icon {
  width: 20px;
  height: 20px;
}

.info-banner__content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.info-banner__title {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
}

.info-banner__desc {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
  margin: 0;
  line-height: 1.5;
}
</style>
