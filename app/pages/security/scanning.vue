<script setup>
import { ref } from 'vue'
import Card from '../../components/Card.vue'

// ── Scan stages ────────────────────────────────────────────────────
const scanStages = [
  { label: 'Dependencies', icon: 'i-lucide-check-circle', status: 'done' },
  { label: 'Containers', icon: 'i-lucide-shield-check', status: 'active' },
  { label: 'Code Analysis', icon: 'i-lucide-code-2', status: 'pending' },
  { label: 'Secrets', icon: 'i-lucide-key-round', status: 'pending' },
  { label: 'Finalizing', icon: 'i-lucide-file-check', status: 'pending' },
]

// ── Stat cards ─────────────────────────────────────────────────────
const statCards = [
  {
    title: 'SECURITY SCORE',
    icon: 'i-lucide-shield',
    iconColor: '#22c55e',
    iconBg: '#163d2e',
    value: 'A',
    valueSuffix: ' 94%',
    accent: '#22c55e',
    trend: { direction: 'up', text: '3% increase from last week', color: '#22c55e' },
  },
  {
    title: 'CRITICAL ISSUES',
    icon: 'i-lucide-triangle-alert',
    iconColor: '#ef4444',
    iconBg: '#2d1515',
    value: '5',
    trend: { direction: 'up', text: '+2 new since last scan', color: '#ef4444' },
  },
  {
    title: 'High Severity',
    icon: 'i-lucide-triangle-alert',
    iconColor: '#f97316',
    iconBg: '#2d1e10',
    value: '12',
    trend: { direction: 'down', text: '-3 resolved this week', color: '#22c55e' },
  },
  {
    title: 'Total Scans',
    icon: 'i-lucide-scan-line',
    iconColor: '#3b82f6',
    iconBg: '#0f1f40',
    value: '55',
    subtitle: 'This Year',
  },
]

// ── AI Security Analysis ───────────────────────────────────────────
const aiActions = [
  { label: 'Auto-Fix Critical Issues', icon: 'sparkles', primary: true },
  { label: 'Review Findings' },
  { label: 'Enable Auto-Remediation' },
]
</script>

<template>
  <PageHeader
    title="Security Scanning"
    description="Real-time security monitoring and automated threat detection"
    :primaryAction="{ label: 'Start New Scan', icon: 'play' }"
  />

  <div class="space-y-4 mt-4">

    <!-- Active Scan Progress -->
    <ScanProgressCard
      title="Scan in Progress"
      scanId="SC-8842"
      scanType="Full System Scan"
      environment="Production"
      estimatedTime="~4m 20s"
      :progress="40"
      statusLabel="Running"
      statusColor="#22c55e"
      statusBg="#163d2e"
      :stages="scanStages"
    />

    <!-- 4 Stat Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card v-for="(item, i) in statCards" :key="i" v-bind="item" />
    </div>

    <!-- AI Security Analysis -->
    <AIInsightCard
      title="AI Security Analysis"
      icon="i-lucide-sparkles"
      :actions="aiActions"
    >
      This scan detected a <span class="text-[#ef4444] font-semibold">40% increase</span> in high-severity issues compared to the last 7 days. The majority originate from outdated dependencies in the
      <span class="ai-tag">payment-service</span> and <span class="ai-tag">data-pipeline</span> projects.
    </AIInsightCard>

    <!-- Vulnerability Trends Line Chart -->
    <VulnerabilityTrendsLine
      title="Vulnerability Trends"
      subtitle="7-day severity distribution"
    />

  </div>
</template>

<style scoped>
.ai-tag {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--color-border, #26282b);
  color: var(--color-muted, #a9b2bf);
}
</style>