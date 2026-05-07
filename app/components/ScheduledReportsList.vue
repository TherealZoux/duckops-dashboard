<template>
  <div class="sched-reports">
    <div class="sched-reports__header">
      <UIcon name="i-lucide-clock" class="w-5 h-5 text-white" />
      <h3 class="sched-reports__title">Scheduled Reports</h3>
    </div>

    <div class="sched-reports__list">
      <div
        v-for="item in items"
        :key="item.label"
        class="sched-reports__item"
      >
        <div class="sched-reports__info">
          <span class="sched-reports__label">{{ item.label }}</span>
          <span class="sched-reports__schedule">{{ item.schedule }}</span>
          <span v-if="item.emailEnabled" class="sched-reports__email">
            <UIcon name="i-lucide-mail" class="w-3 h-3" />
            Email enabled
          </span>
        </div>
        <ToggleSwitch v-model="item.enabled" />
      </div>
    </div>

    <button class="sched-reports__manage" @click="$emit('manage')">
      Manage Schedule
    </button>
  </div>
</template>

<script setup>
import ToggleSwitch from 'primevue/toggleswitch'

defineProps({
  /**
   * Array of scheduled reports:
   * [{ label, schedule, enabled, emailEnabled? }]
   */
  items: { type: Array, required: true },
})

defineEmits(['manage'])
</script>

<style scoped>
.sched-reports {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
  padding: 20px;
}

.sched-reports__header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.sched-reports__title {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.sched-reports__list {
  display: flex;
  flex-direction: column;
}

.sched-reports__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border, #26282b);
}

.sched-reports__item:last-child {
  border-bottom: none;
}

.sched-reports__info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.sched-reports__label {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.sched-reports__schedule {
  font-size: 11px;
  color: var(--color-muted, #a9b2bf);
}

.sched-reports__email {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 500;
  background: rgba(36, 104, 255, 0.1);
  color: var(--color-primary, #2468ff);
  width: fit-content;
  margin-top: 2px;
}

.sched-reports__manage {
  display: block;
  width: 100%;
  text-align: center;
  padding: 10px;
  margin-top: 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-primary, #2468ff);
  background: none;
  border: none;
  cursor: pointer;
  transition: opacity 0.15s;
}

.sched-reports__manage:hover {
  opacity: 0.8;
}
</style>
