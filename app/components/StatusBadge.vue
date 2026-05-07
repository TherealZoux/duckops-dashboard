<template>
  <span
    class="status-badge"
    :style="{
      background: bg,
      color: color,
      borderColor: borderColor || 'transparent',
    }"
  >
    <!-- Dot indicator -->
    <span
      v-if="dot"
      class="status-badge__dot"
      :class="{ 'animate-pulse': pulse }"
      :style="{ background: color }"
    />
    <!-- Icon -->
    <UIcon v-if="icon" :name="icon" class="status-badge__icon" />
    {{ label }}
  </span>
</template>

<script setup>
defineProps({
  /** Badge text */
  label: { type: String, required: true },
  /** Text color */
  color: { type: String, default: '#a9b2bf' },
  /** Background color */
  bg: { type: String, default: '#1a1d27' },
  /** Optional border color */
  borderColor: { type: String, default: '' },
  /** Show a colored dot before the text */
  dot: { type: Boolean, default: false },
  /** Animate the dot (pulse) */
  pulse: { type: Boolean, default: false },
  /** Optional icon name (Lucide) */
  icon: { type: String, default: '' },
})
</script>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid transparent;
}

.status-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-badge__icon {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}
</style>
