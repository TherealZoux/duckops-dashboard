<template>
  <div class="ai-insight-card">
    <!-- Header -->
    <div class="ai-insight-card__header">
      <div class="ai-insight-card__icon-wrap">
        <UIcon :name="icon" class="ai-insight-card__icon" />
      </div>
      <h3 class="ai-insight-card__title">{{ title }}</h3>
    </div>

    <!-- Body slot — for paragraph-style content (Reports AI Summary) -->
    <div v-if="$slots.default" class="ai-insight-card__body">
      <slot />
    </div>

    <!-- Items list — for bullet-point insights (Pipeline Details, Scanning) -->
    <div v-if="items?.length" class="ai-insight-card__items">
      <div
        v-for="(item, i) in items"
        :key="i"
        class="ai-insight-card__item"
      >
        <span class="ai-insight-card__item-dot" :style="{ background: item.dotColor || '#a78bfa' }" />
        <div class="ai-insight-card__item-content">
          <span class="ai-insight-card__item-title">{{ item.title }}</span>
          <span class="ai-insight-card__item-desc">{{ item.description }}</span>
          <span v-if="item.meta" class="ai-insight-card__item-meta">{{ item.meta }}</span>
        </div>
      </div>
    </div>

    <!-- Action buttons -->
    <div v-if="actions?.length" class="ai-insight-card__actions">
      <button
        v-for="(action, i) in actions"
        :key="i"
        class="ai-insight-card__action"
        :class="{ 'ai-insight-card__action--primary': action.primary }"
        @click="$emit('action', action)"
      >
        <UIcon v-if="action.icon" :name="`i-lucide-${action.icon}`" class="w-3.5 h-3.5" />
        {{ action.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  /** Card title */
  title: { type: String, required: true },
  /** Icon name (Lucide) */
  icon: { type: String, default: 'i-lucide-sparkles' },
  /**
   * Insight items (bullet list)
   * [{ title, description, meta?, dotColor? }]
   */
  items: { type: Array, default: null },
  /**
   * Action buttons
   * [{ label, icon?, primary? }]
   */
  actions: { type: Array, default: null },
})

defineEmits(['action'])
</script>

<style scoped>
.ai-insight-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(139, 92, 246, 0.02) 100%);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 12px;
}

.ai-insight-card__header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ai-insight-card__icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(139, 92, 246, 0.15);
  flex-shrink: 0;
}

.ai-insight-card__icon {
  width: 18px;
  height: 18px;
  color: #a78bfa;
}

.ai-insight-card__title {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

/* Body (paragraph mode) */
.ai-insight-card__body {
  font-size: 13px;
  line-height: 1.7;
  color: var(--color-muted, #a9b2bf);
}

/* Items list */
.ai-insight-card__items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ai-insight-card__item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.ai-insight-card__item-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 5px;
  flex-shrink: 0;
}

.ai-insight-card__item-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ai-insight-card__item-title {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.ai-insight-card__item-desc {
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
}

.ai-insight-card__item-meta {
  font-size: 11px;
  color: var(--color-muted, #a9b2bf);
  opacity: 0.7;
}

/* Actions */
.ai-insight-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.ai-insight-card__action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid var(--color-border, #26282b);
  background: transparent;
  color: var(--color-muted, #a9b2bf);
  transition: all 0.15s;
}

.ai-insight-card__action:hover {
  color: #ffffff;
  border-color: rgba(139, 92, 246, 0.4);
  background: rgba(139, 92, 246, 0.08);
}

.ai-insight-card__action--primary {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
  color: #a78bfa;
}

.ai-insight-card__action--primary:hover {
  background: rgba(139, 92, 246, 0.3);
  color: #c4b5fd;
}
</style>
