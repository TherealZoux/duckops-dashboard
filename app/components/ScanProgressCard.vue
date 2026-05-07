<template>
  <div class="scan-progress">
    <!-- Progress bar -->
    <div class="scan-progress__bar">
      <div class="scan-progress__bar-fill" :style="{ width: progress + '%' }" />
    </div>

    <!-- Card body -->
    <div class="scan-progress__card">
      <div class="scan-progress__top">
        <div class="scan-progress__info">
          <div class="scan-progress__icon-wrap">
            <UIcon name="i-lucide-scan-line" class="scan-progress__icon" />
          </div>
          <div class="scan-progress__details">
            <div class="flex items-center gap-3 flex-wrap">
              <h3 class="scan-progress__title">{{ title }}</h3>
              <StatusBadge
                :label="statusLabel"
                :color="statusColor"
                :bg="statusBg"
                :dot="true"
                :pulse="true"
              />
            </div>
            <div class="scan-progress__meta">
              <span class="scan-progress__meta-link">{{ scanId }}</span>
              <span>•</span>
              <span>{{ scanType }}</span>
              <span>•</span>
              <span>{{ environment }}</span>
            </div>
          </div>
        </div>

        <div class="scan-progress__right">
          <div class="scan-progress__time">
            <span class="scan-progress__time-label">Estimated Time</span>
            <span class="scan-progress__time-value">{{ estimatedTime }}</span>
          </div>
          <button class="scan-progress__cancel" @click="$emit('cancel')">
            <UIcon name="i-lucide-circle-x" class="w-4 h-4" />
            Cancel
          </button>
        </div>
      </div>

      <!-- Stage indicator -->
      <div class="scan-progress__stages">
        <ScanStageIndicator :stages="stages" />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  /** Card title */
  title: { type: String, default: 'Scan in Progress' },
  /** Scan ID */
  scanId: { type: String, default: 'SC-8842' },
  /** Scan type */
  scanType: { type: String, default: 'Full System Scan' },
  /** Environment */
  environment: { type: String, default: 'Production' },
  /** Estimated time */
  estimatedTime: { type: String, default: '~4m 20s' },
  /** Progress percentage */
  progress: { type: Number, default: 40 },
  /** Status badge */
  statusLabel: { type: String, default: 'Running' },
  statusColor: { type: String, default: '#22c55e' },
  statusBg: { type: String, default: '#163d2e' },
  /** Stages array */
  stages: { type: Array, required: true },
})

defineEmits(['cancel'])
</script>

<style scoped>
.scan-progress {
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* Progress bar */
.scan-progress__bar {
  height: 4px;
  background: var(--color-border, #26282b);
  border-radius: 2px 2px 0 0;
  overflow: hidden;
}

.scan-progress__bar-fill {
  height: 100%;
  background: var(--color-primary, #2468ff);
  border-radius: 2px;
  transition: width 0.5s ease;
}

/* Card */
.scan-progress__card {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-top: none;
  border-radius: 0 0 12px 12px;
  padding: 24px;
}

.scan-progress__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.scan-progress__info {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.scan-progress__icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: rgba(36, 104, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.scan-progress__icon {
  width: 22px;
  height: 22px;
  color: var(--color-primary, #2468ff);
}

.scan-progress__details {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.scan-progress__title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.scan-progress__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
}

.scan-progress__meta-link {
  color: var(--color-primary, #2468ff);
  font-weight: 500;
}

.scan-progress__right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.scan-progress__time {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.scan-progress__time-label {
  font-size: 11px;
  color: var(--color-muted, #a9b2bf);
}

.scan-progress__time-value {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
}

.scan-progress__cancel {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
  transition: all 0.15s;
}

.scan-progress__cancel:hover {
  background: rgba(239, 68, 68, 0.2);
}

.scan-progress__stages {
  padding-top: 8px;
}
</style>
