<template>
  <span
    class="severity-badge"
    :style="{ background: config.bg, color: config.color }"
  >
    {{ label || config.label }}
    <span v-if="count !== null" class="severity-badge__count">{{ count }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /** Severity level */
  severity: {
    type: String,
    required: true,
    validator: v => ['critical', 'high', 'medium', 'low', 'info'].includes(v),
  },
  /** Override label text */
  label: { type: String, default: '' },
  /** Optional count to display */
  count: { type: [Number, String], default: null },
})

const severityMap = {
  critical: { label: 'Critical', bg: '#2d1515', color: '#ef4444' },
  high:     { label: 'High',     bg: '#2d1e10', color: '#f97316' },
  medium:   { label: 'Medium',   bg: '#2d2a10', color: '#eab308' },
  low:      { label: 'Low',      bg: '#0f2d1a', color: '#22c55e' },
  info:     { label: 'Info',     bg: '#0f1f40', color: '#3b82f6' },
}

const config = computed(() => severityMap[props.severity] || severityMap.info)
</script>

<style scoped>
.severity-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  text-transform: capitalize;
}

.severity-badge__count {
  font-weight: 700;
}
</style>
