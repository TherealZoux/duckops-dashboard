<script setup>
import { ref, reactive } from 'vue'
import Select from 'primevue/select'
import Card from '../../components/Card.vue'

// ── Filter Dropdowns ───────────────────────────────────────────────
const timeRange = ref('7d')
const timeOptions = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'Last 90 Days', value: '90d' },
]

const projectFilter = ref('all')
const projectOptions = [
  { label: 'All Projects', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
]

const severityFilter = ref('all')
const severityOptions = [
  { label: 'All Severities', value: 'all' },
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
]

// ── Type Tabs ──────────────────────────────────────────────────────
const activeType = ref('all')
const typeTabs = [
  { key: 'all', label: 'All' },
  { key: 'executive', label: 'Executive' },
  { key: 'technical', label: 'Technical' },
  { key: 'compliance', label: 'Compliance' },
  { key: 'incident', label: 'Incident' },
]

// ── Report mini-stat cards ─────────────────────────────────────────
const miniStats = [
  {
    title: 'Total Vulns',
    icon: 'i-lucide-shield',
    iconColor: '#3b82f6',
    iconBg: '#0f1f40',
    value: '87',
    subtitle: 'Across all projects',
  },
  {
    title: 'Critical',
    icon: 'i-lucide-triangle-alert',
    iconColor: '#ef4444',
    iconBg: '#2d1515',
    value: '5',
    trend: { direction: 'up', text: '+2 new', color: '#ef4444' },
  },
  {
    title: 'MTTF',
    icon: 'i-lucide-clock',
    iconColor: '#3b82f6',
    iconBg: '#0f1f40',
    value: '4.2 d',
    trend: { direction: 'down', text: '-12% vs last month', color: '#22c55e' },
  },
  {
    title: 'Score',
    icon: 'i-lucide-check-circle',
    iconColor: '#22c55e',
    iconBg: '#163d2e',
    value: '94%',
    trend: { direction: 'up', text: '+3% vs last month', color: '#22c55e' },
  },
]

// ── Quick Export ────────────────────────────────────────────────────
const exportItems = [
  { label: 'Executive Summary', meta: 'Generated today', icon: 'i-lucide-file-text', iconBg: 'rgba(34, 197, 94, 0.1)', iconColor: '#22c55e' },
  { label: 'Full Technical Report', meta: 'Generated yesterday', icon: 'i-lucide-file-code', iconBg: 'rgba(36, 104, 255, 0.1)', iconColor: '#2468ff' },
  { label: 'Vulnerability List', meta: 'Generated 2 days ago', icon: 'i-lucide-file-warning', iconBg: 'rgba(249, 115, 22, 0.1)', iconColor: '#f97316' },
  { label: 'Compliance Audit', meta: 'Generated 1 week ago', icon: 'i-lucide-file-check', iconBg: 'rgba(139, 92, 246, 0.1)', iconColor: '#8b5cf6' },
]

// ── Scheduled Reports ──────────────────────────────────────────────
const scheduledReports = reactive([
  { label: 'Weekly Executive Report', schedule: 'Every Monday 9:00 AM', enabled: false, emailEnabled: true },
  { label: 'Monthly Compliance Report', schedule: '1st of each month', enabled: false, emailEnabled: false },
  { label: 'Daily Vulnerability Digest', schedule: 'Every day 6:00 AM', enabled: false, emailEnabled: true },
])
</script>

<template>
  <PageHeader
    title="Reports & Insights"
    description="Generate, analyze, and export security intelligence reports"
    :primaryAction="{ label: 'Generate New Report', icon: 'file-plus' }"
    :secondaryAction="{ label: 'Schedule Report', icon: 'calendar' }"
  />

  <div class="space-y-4 mt-4">

    <!-- Filters Row -->
    <div class="flex items-center justify-between gap-4 flex-wrap">
      <div class="flex items-center gap-3">
        <Select v-model="timeRange" :options="timeOptions" optionLabel="label" optionValue="value" class="filter-select" />
        <Select v-model="projectFilter" :options="projectOptions" optionLabel="label" optionValue="value" class="filter-select" />
        <Select v-model="severityFilter" :options="severityOptions" optionLabel="label" optionValue="value" class="filter-select" />
      </div>
      <FilterTabs :tabs="typeTabs" v-model="activeType" />
    </div>

    <!-- Main Content: 2/3 + 1/3 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">

      <!-- Left Column (2/3) -->
      <div class="lg:col-span-2 flex flex-col gap-4">

        <!-- Report Preview Card -->
        <ReportPreviewCard
          type="Executive Report"
          generatedDate="Feb 10, 2026"
          dataAge="2 hours ago"
          title="Q1 2026 Security Posture"
          author="Alex Chen"
          authorInitial="A"
          projects="All Projects"
        >
          <!-- Mini stat cards inside report -->
          <div class="grid grid-cols-2 xl:grid-cols-4 gap-3 mt-3">
            <Card v-for="(stat, i) in miniStats" :key="i" v-bind="stat" size="compact" />
          </div>
        </ReportPreviewCard>

        <!-- AI Executive Summary -->
        <AIInsightCard
          title="AI Executive Summary"
          icon="i-lucide-sparkles"
        >
          The overall security posture has <span class="text-[#22c55e] font-semibold">improved by 3%</span> compared to the previous period, driven by the remediation of 12 high-severity vulnerabilities in the payment-service. However, <span class="text-[#ef4444] font-semibold">2 new critical issues</span> were detected in the auth-microservice related to OpenSSL dependencies.
          <br /><br />
          Mean Time to Fix (MTTF) has decreased to <span class="text-[#3b82f6] font-semibold">4.2 days</span>, indicating faster response times from the development team. We recommend prioritizing the upgrade of the infrastructure-terraform project to address the remaining critical findings before the next deployment cycle.
        </AIInsightCard>

        <!-- Bottom Charts Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <VulnerabilityTrendsLine
            title="Vulnerability Trends"
            subtitle=""
          />
          <GaugeChart title="Scheduled Reports" />
        </div>

      </div>

      <!-- Right Column (1/3) -->
      <div class="flex flex-col gap-4">
        <QuickExportList :items="exportItems" />
        <ScheduledReportsList :items="scheduledReports" />
      </div>

    </div>
  </div>
</template>

<style scoped>
/* PrimeVue Select override */
:deep(.p-select) {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 13px;
  color: #ffffff;
  min-width: 130px;
  cursor: pointer;
}

:deep(.p-select:hover) {
  border-color: var(--color-primary);
}

:deep(.p-select-label) {
  color: #ffffff;
  font-size: 13px;
  padding: 0;
}

:deep(.p-select-dropdown) {
  color: var(--color-muted);
}

:deep(.p-select-overlay) {
  background: #0e1321;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

:deep(.p-select-option) {
  font-size: 13px;
  color: var(--color-muted);
  padding: 8px 14px;
}

:deep(.p-select-option:hover),
:deep(.p-select-option.p-select-option-selected) {
  background: #1a2540;
  color: #ffffff;
}
</style>