<script setup>
import { onMounted } from 'vue'
import { useVulnerabilityStore } from '~/stores/vulnerabilities'
import { useScanStore } from '~/stores/scans'
import { usePipelineStore } from '~/stores/pipelines'

const vulnStore = useVulnerabilityStore()
const scanStore = useScanStore()
const pipelineStore = usePipelineStore()

onMounted(() => {
  scanStore.fetchStats()
  pipelineStore.fetchStats()
})

const breadcrumb = [{ label: 'Home', to: '/' }, { label: 'Overview' }]
const actions = [
  { label: 'Run New Scan', icon: 'play' },
  { label: 'Open CLI', icon: 'terminal' },
]

</script>

<template>
  <PageHeader title="Security Overview"
    description="Real-time insights into your CI/CD security posture and AI automation." :breadcrumb="breadcrumb"
    :primaryAction="actions[0]" :secondaryAction="actions[1]" lastUpdated="just now" />

  <div class="space-y-4 mt-2">

    <!-- Row 1 — 4 stat cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card v-for="(item, i) in dashboardItems" :key="i" v-bind="item" />
    </div>

    <!-- Row 2 — Trends (2/3) + Activity (1/3) -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2">
        <VulnerabilityTrends />
      </div>
      <AIActivityStream />
    </div>

    <!-- Row 3 — Scans (2/3) + Top Vulns (1/3) -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2">
        <RecentScans />
      </div>
      <TopVulnerabilities />
    </div>

  </div>
</template>
