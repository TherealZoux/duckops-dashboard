<template>
  <div class="scan-stages">
    <div class="scan-stages__line" />
    <div class="scan-stages__line-fill" :style="{ width: progressWidth }" />

    <div
      v-for="(stage, i) in stages"
      :key="stage.label"
      class="scan-stage"
      :class="{
        'scan-stage--done': stage.status === 'done',
        'scan-stage--active': stage.status === 'active',
        'scan-stage--pending': stage.status === 'pending',
      }"
    >
      <div class="scan-stage__circle">
        <UIcon v-if="stage.status === 'done'" name="i-lucide-check" class="scan-stage__icon" />
        <UIcon v-else :name="stage.icon" class="scan-stage__icon" />
      </div>
      <span class="scan-stage__label">{{ stage.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /**
   * Array of stages:
   * [{ label, icon, status: 'done' | 'active' | 'pending' }]
   */
  stages: { type: Array, required: true },
})

const progressWidth = computed(() => {
  const doneCount = props.stages.filter(s => s.status === 'done').length
  const activeCount = props.stages.filter(s => s.status === 'active').length
  const total = props.stages.length
  if (total <= 1) return '0%'
  const progress = (doneCount + activeCount * 0.5) / (total - 1)
  return `${Math.min(progress * 100, 100)}%`
})
</script>

<style scoped>
.scan-stages {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
  padding: 0 20px;
}

/* Background line */
.scan-stages__line {
  position: absolute;
  top: 22px;
  left: 60px;
  right: 60px;
  height: 2px;
  background: var(--color-border, #26282b);
  z-index: 0;
}

/* Progress fill */
.scan-stages__line-fill {
  position: absolute;
  top: 22px;
  left: 60px;
  height: 2px;
  background: var(--color-primary, #2468ff);
  z-index: 1;
  transition: width 0.5s ease;
}

.scan-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 2;
  background: #0e1321;
}

.scan-stage__circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--color-border, #26282b);
  background: var(--color-background, #060b19);
  transition: all 0.3s;
}

.scan-stage--done .scan-stage__circle {
  border-color: #22c55e;
  background: rgba(34, 197, 94, 0.1);
}

.scan-stage--active .scan-stage__circle {
  border-color: var(--color-primary, #2468ff);
  background: rgba(36, 104, 255, 0.15);
  animation: pulse-ring 2s ease-in-out infinite;
}

.scan-stage--pending .scan-stage__circle {
  border-color: var(--color-border, #26282b);
  background: var(--color-background, #060b19);
  opacity: 0.4;
}

.scan-stage__icon {
  width: 20px;
  height: 20px;
}

.scan-stage--done .scan-stage__icon {
  color: #22c55e;
}

.scan-stage--active .scan-stage__icon {
  color: var(--color-primary, #2468ff);
}

.scan-stage--pending .scan-stage__icon {
  color: var(--color-muted, #a9b2bf);
}

.scan-stage__label {
  font-size: 11px;
  font-weight: 500;
  text-align: center;
}

.scan-stage--done .scan-stage__label {
  color: #22c55e;
}

.scan-stage--active .scan-stage__label {
  color: var(--color-primary, #2468ff);
}

.scan-stage--pending .scan-stage__label {
  color: var(--color-muted, #a9b2bf);
  opacity: 0.4;
}

@keyframes pulse-ring {
  0%, 100% { box-shadow: 0 0 0 0 rgba(36, 104, 255, 0.3); }
  50% { box-shadow: 0 0 0 8px rgba(36, 104, 255, 0); }
}
</style>
