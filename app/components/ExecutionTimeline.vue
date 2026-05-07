<template>
  <div class="timeline">
    <div class="timeline__header">
      <h3 class="timeline__title">Execution Timeline</h3>
      <p class="timeline__subtitle">Pipeline stages and their status</p>
    </div>

    <div class="timeline__steps">
      <div
        v-for="(step, i) in steps"
        :key="step.name"
        class="timeline__step"
      >
        <!-- Connector line (not on first) -->
        <div v-if="i > 0" class="timeline__connector" :style="{ background: lineColor(step) }" />

        <!-- Step content -->
        <div class="timeline__step-row">
          <!-- Circle icon -->
          <div class="timeline__circle" :style="{ background: circleBg(step), borderColor: circleColor(step) }">
            <UIcon :name="stepIcon(step)" class="timeline__circle-icon" :style="{ color: circleColor(step) }" />
          </div>

          <!-- Info -->
          <div class="timeline__info">
            <span class="timeline__step-name">{{ step.name }}</span>
            <span class="timeline__step-time">Started at {{ step.startedAt }}</span>
          </div>

          <!-- Duration + expand -->
          <div class="timeline__meta">
            <span class="timeline__duration">{{ step.duration }}</span>
            <button class="timeline__expand" @click="toggle(i)">
              <UIcon name="i-lucide-chevron-down" class="timeline__expand-icon" :class="{ 'rotate-180': expanded.includes(i) }" />
            </button>
          </div>
        </div>

        <!-- Expandable content slot -->
        <div v-if="expanded.includes(i)" class="timeline__expanded">
          <slot :name="`step-${i}`" :step="step">
            <p class="text-xs text-[var(--color-muted)]">No additional details.</p>
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  /**
   * Steps array
   * [{ name, startedAt, duration, status: 'done'|'running'|'pending' }]
   */
  steps: { type: Array, required: true },
})

const expanded = ref([])

function toggle(index) {
  const idx = expanded.value.indexOf(index)
  if (idx === -1) expanded.value.push(index)
  else expanded.value.splice(idx, 1)
}

function stepIcon(step) {
  if (step.status === 'done') return 'i-lucide-check-circle'
  if (step.status === 'running') return 'i-lucide-loader'
  return 'i-lucide-circle'
}

function circleColor(step) {
  if (step.status === 'done') return '#22c55e'
  if (step.status === 'running') return '#2468ff'
  return '#4b5563'
}

function circleBg(step) {
  if (step.status === 'done') return 'rgba(34, 197, 94, 0.1)'
  if (step.status === 'running') return 'rgba(36, 104, 255, 0.1)'
  return 'rgba(75, 85, 99, 0.1)'
}

function lineColor(step) {
  if (step.status === 'done') return '#22c55e'
  if (step.status === 'running') return '#2468ff'
  return '#26282b'
}
</script>

<style scoped>
.timeline {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
}

.timeline__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.timeline__title {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.timeline__subtitle {
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
  margin: 0;
}

.timeline__steps {
  display: flex;
  flex-direction: column;
  padding-left: 4px;
}

.timeline__step {
  position: relative;
  display: flex;
  flex-direction: column;
}

.timeline__connector {
  position: absolute;
  left: 17px;
  top: -20px;
  width: 2px;
  height: 20px;
}

.timeline__step-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
}

.timeline__circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid;
  flex-shrink: 0;
}

.timeline__circle-icon {
  width: 18px;
  height: 18px;
}

.timeline__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.timeline__step-name {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.timeline__step-time {
  font-size: 11px;
  color: var(--color-muted, #a9b2bf);
}

.timeline__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.timeline__duration {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted, #a9b2bf);
}

.timeline__expand {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: var(--color-muted, #a9b2bf);
  display: flex;
  align-items: center;
  transition: color 0.15s;
}

.timeline__expand:hover {
  color: #ffffff;
}

.timeline__expand-icon {
  width: 16px;
  height: 16px;
  transition: transform 0.2s;
}

.timeline__expanded {
  padding: 8px 0 8px 50px;
}
</style>
