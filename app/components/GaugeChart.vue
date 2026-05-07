<template>
  <div class="gauge-chart-card">
    <div class="gauge-chart-card__header">
      <span class="text-sm font-semibold text-white">{{ title }}</span>
    </div>
    <div class="gauge-chart-card__body" style="height: 200px;">
      <Chart type="doughnut" :data="chartData" :options="chartOptions" style="width:100%;height:100%;" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Chart from 'primevue/chart'

const props = defineProps({
  title: { type: String, default: 'Scheduled Reports' },
  segments: {
    type: Array,
    default: () => [
      { label: 'Executive', value: 40, color: '#2468ff' },
      { label: 'Technical', value: 25, color: '#6366f1' },
      { label: 'Compliance', value: 20, color: '#f97316' },
      { label: 'Incident', value: 15, color: '#ef4444' },
    ],
  },
})

const chartData = computed(() => ({
  labels: props.segments.map(s => s.label),
  datasets: [{
    data: props.segments.map(s => s.value),
    backgroundColor: props.segments.map(s => s.color),
    borderWidth: 0,
    borderRadius: 4,
    spacing: 3,
    cutout: '70%',
  }],
}))

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 400 },
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#a9b2bf',
        font: { size: 11 },
        padding: 12,
        usePointStyle: true,
        pointStyleWidth: 8,
      },
    },
    tooltip: {
      backgroundColor: '#131929',
      borderColor: '#2a2f3d',
      borderWidth: 1,
      titleColor: '#ffffff',
      bodyColor: '#a9b2bf',
      padding: 12,
    },
  },
}))
</script>

<style scoped>
.gauge-chart-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
}

.gauge-chart-card__header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gauge-chart-card__body {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
