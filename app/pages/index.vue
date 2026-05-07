<script setup>
import Card from '../components/Card.vue'
const breadcrumb = [{ label: 'Home', to: '/' }, { label: 'Overview' }]
const actions = [
  { label: 'Run New Scan', icon: 'play' },
  { label: 'Open CLI', icon: 'terminal' },
]

const dashboardItems = [
  {
    title: 'Overall Risk Score',
    icon: 'i-lucide-shield-check',
    iconColor: '#22c55e',
    iconBg: '#163d2e',
    value: '85',
    valueSuffix: '/100',
    accent: '#22c55e',
    trend: { direction: 'up', text: '+5%', color: '#22c55e' },
  },
  {
    title: 'Active Vulnerabilities',
    icon: 'i-lucide-circle-alert',
    iconColor: '#ef4444',
    iconBg: '#2d1515',
    value: '24',
    trend: { direction: 'up', text: '+2' },
    footer: {
      type: 'progress',
      bars: [
        { label: '6 Critical', percent: 25, color: '#ef4444' },
        { label: '8 High', percent: 33, color: '#f97316' },
        { label: '12 Med', percent: 50, color: '#3b82f6' },
      ],
    },
  },
  {
    title: 'AI Fixes Today',
    icon: 'i-lucide-zap',
    iconColor: '#FFC34C',
    iconBg: '#FAAE1720',
    value: '12',
    subtitle: 'Saved approx. 4.5 engineering hours',
    badge: { text: 'Auto-merged', bg: '#137FEC10', color: '#2468FF' },
  },
  {
    title: 'Pipelines Running',
    icon: 'i-lucide-activity',
    iconColor: '#2468ff',
    iconBg: '#0f1f40',
    value: '8',
    footer: {
      type: 'text',
      items: [
        { tag: { text: 'Total: 143 today', bg: '#1e2230', color: '#a9b2bf' }, text: '' },
        { dot: '#22c55e', text: 'All systems operational' },
      ],
    },
  },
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
