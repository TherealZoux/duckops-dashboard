<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Card from '../../components/Card.vue'
import { usePipelineStore } from '~/stores/pipelines'
import type { PipelineStage, PipelineVulnerability, PipelineAiInsight } from '~/stores/pipelines'

const route = useRoute()
const pipelineId = route.params.id as string
const pipelineStore = usePipelineStore()

onMounted(() => {
  pipelineStore.fetchOne(pipelineId)
  pipelineStore.fetchStages(pipelineId)
  pipelineStore.fetchVulnerabilities(pipelineId)
  pipelineStore.fetchAiInsights(pipelineId)
})

const stageLabelMap: Record<string, string> = {
  build: 'Build',
  test: 'Test',
  security_scan: 'Security Scan',
  deploy: 'Deploy',
}

const stageStatusMap: Record<string, string> = {
  success: 'done',
  failed: 'failed',
  running: 'active',
  skipped: 'pending',
}

const timelineSteps = computed(() =>
  pipelineStore.stages.map((s: PipelineStage) => ({
    name: stageLabelMap[s.name] || s.name,
    startedAt: s.started_at ? new Date(s.started_at).toLocaleTimeString() : '—',
    duration: s.duration_seconds ? `${Math.floor(s.duration_seconds / 60)}m ${s.duration_seconds % 60}s` : '—',
    status: stageStatusMap[s.status] || 'pending',
  }))
)

const logs = computed(() => {
  const result: Record<string, string[]> = {}
  pipelineStore.stages.forEach((s: PipelineStage) => {
    const label = stageLabelMap[s.name] || s.name
    result[label] = s.logs ? s.logs.split('\n').filter(Boolean) : [`No logs for ${label.toLowerCase()} stage.`]
  })
  return result
})

const compactStats = computed(() => {
  const p = pipelineStore.current
  return [
    {
      title: 'Duration',
      icon: 'i-lucide-clock',
      iconColor: '#6366f1',
      value: p?.duration_seconds
        ? `${Math.floor(p.duration_seconds / 60)}m ${p.duration_seconds % 60}s`
        : '—',
    },
    {
      title: 'Trigger',
      icon: 'i-lucide-git-pull-request',
      iconColor: '#a78bfa',
      value: p?.trigger_type
        ? p.trigger_type.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())
        : '—',
    },
    {
      title: 'Security',
      icon: 'i-lucide-shield',
      iconColor: p?.vuln_status === 'passed' ? '#22c55e' : p?.vuln_status === 'failed' ? '#ef4444' : '#f59e0b',
      value: p?.vuln_status
        ? p.vuln_status.charAt(0).toUpperCase() + p.vuln_status.slice(1)
        : '—',
      valueColor: p?.vuln_status === 'passed' ? '#22c55e' : p?.vuln_status === 'failed' ? '#ef4444' : undefined,
    },
    {
      title: 'AI Optimized',
      icon: 'i-lucide-sparkles',
      iconColor: '#f59e0b',
      value: p?.ai_optimized ? 'Yes' : 'No',
    },
    {
      title: 'Time Saved',
      icon: 'i-lucide-zap',
      iconColor: '#22c55e',
      value: p?.time_saved_seconds
        ? `${Math.floor(p.time_saved_seconds / 60)}m ${p.time_saved_seconds % 60}s`
        : '—',
    },
  ]
})

const scanResults = computed(() => {
  const v = pipelineStore.vulnerabilities as PipelineVulnerability | null
  if (v) {
    return [
      { severity: 'critical', label: 'Critical', count: v.critical_count, color: '#ef4444', bg: '#2d1515' },
      { severity: 'high', label: 'High', count: v.high_count, color: '#f97316', bg: '#2d1e10' },
      { severity: 'medium', label: 'Medium', count: v.medium_count, color: '#eab308', bg: '#2d2a10' },
      { severity: 'low', label: 'Low', count: v.low_count, color: '#22c55e', bg: '#0f2d1a' },
    ]
  }
  const p = pipelineStore.current
  if (p && (p.vuln_critical || p.vuln_high)) {
    return [
      { severity: 'critical', label: 'Critical', count: p.vuln_critical ?? 0, color: '#ef4444', bg: '#2d1515' },
      { severity: 'high', label: 'High', count: p.vuln_high ?? 0, color: '#f97316', bg: '#2d1e10' },
    ]
  }
  return [
    { severity: 'critical', label: 'Critical', count: 0, color: '#ef4444', bg: '#2d1515' },
    { severity: 'high', label: 'High', count: 0, color: '#f97316', bg: '#2d1e10' },
    { severity: 'medium', label: 'Medium', count: 0, color: '#eab308', bg: '#2d2a10' },
    { severity: 'low', label: 'Low', count: 0, color: '#22c55e', bg: '#0f2d1a' },
  ]
})

const aiInsights = computed(() =>
  pipelineStore.aiInsights.map((insight: PipelineAiInsight) => ({
    title: insight.insight_text.split('\n')[0] || insight.insight_text,
    description: insight.category === 'optimization' ? 'Optimization suggestion' : insight.category === 'warning' ? 'Warning' : 'Information',
    meta: new Date(insight.created_at || '').toLocaleDateString() || '',
    dotColor: insight.category === 'optimization' ? '#22c55e' : insight.category === 'warning' ? '#f59e0b' : '#a78bfa',
  }))
)

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  success: { label: 'Passed', bg: '#163d2e', color: '#22c55e' },
  passed: { label: 'Passed', bg: '#163d2e', color: '#22c55e' },
  failed: { label: 'Failed', bg: '#2d1515', color: '#ef4444' },
  running: { label: 'Running', bg: '#0f1f40', color: '#2468ff' },
  queued: { label: 'Queued', bg: '#1e1e2d', color: '#a9b2bf' },
  cancelled: { label: 'Cancelled', bg: '#2d1e1e', color: '#a9b2bf' },
}

const currentStatus = computed(() => {
  const s = pipelineStore.current?.status || 'queued'
  return statusConfig[s] || statusConfig.queued
})
</script>

<template>
  <div class="mb-6">
    <NuxtLink to="/pipelines" class="back-link">
      <UIcon name="i-lucide-arrow-left" class="w-4 h-4" />
      Pipelines
    </NuxtLink>
    <span class="back-link__sep">›</span>
    <span class="back-link__current">{{ pipelineStore.current?.repository_name || pipelineStore.current?.branch_name || pipelineId.slice(0, 8) }}</span>
  </div>

  <div class="title-bar">
    <div class="title-bar__left">
      <div class="flex items-center gap-3 flex-wrap">
        <h1 class="title-bar__name">{{ pipelineStore.current?.repository_name || pipelineStore.current?.branch_name || 'Pipeline' }}</h1>
        <StatusBadge :label="currentStatus.label" :color="currentStatus.color" :bg="currentStatus.bg" :dot="true"
          :icon="currentStatus.label === 'Passed' ? 'i-lucide-check' : ''" />
      </div>
      <div class="title-bar__meta">
        <span class="flex items-center gap-1">
          <UIcon name="i-lucide-git-branch" class="w-3.5 h-3.5" />
          {{ pipelineStore.current?.branch_name || '—' }}
        </span>
        <span class="flex items-center gap-1">
          <UIcon name="i-lucide-hash" class="w-3.5 h-3.5" />
          {{ pipelineStore.current?.commit_hash?.slice(0, 7) || '—' }}
        </span>
        <span class="flex items-center gap-1">
          <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5" />
          {{ pipelineStore.current?.created_at ? new Date(pipelineStore.current.created_at).toLocaleString() : '—' }}
        </span>
      </div>
      <p class="title-bar__message" v-if="pipelineStore.current?.commit_author || pipelineStore.current?.commit_message">
        {{ pipelineStore.current?.commit_author || '' }}{{ pipelineStore.current?.commit_author && pipelineStore.current?.commit_message ? ': ' : '' }}{{ pipelineStore.current?.commit_message || '' }}
      </p>
    </div>

    <div class="title-bar__right">
      <button class="btn btn--secondary">
        <UIcon name="i-lucide-terminal" class="btn__icon" />
        View in CLI
      </button>
      <button class="btn btn--primary">
        <UIcon name="i-lucide-rotate-ccw" class="btn__icon" />
        Re-run Pipeline
      </button>
    </div>
  </div>

  <div class="compact-bar">
    <Card v-for="(stat, i) in compactStats" :key="i" size="compact" v-bind="stat" />
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-5 gap-4 mt-4">
    <div class="lg:col-span-3 flex flex-col gap-4">
      <ExecutionTimeline v-if="timelineSteps.length" :steps="timelineSteps" />
      <LogViewer :logs="logs" />
    </div>

    <div class="lg:col-span-2 flex flex-col gap-4">
      <div class="scan-summary">
        <div class="scan-summary__header">
          <UIcon name="i-lucide-shield" class="w-5 h-5 text-white" />
          <h3 class="scan-summary__title">Security Scan</h3>
        </div>

        <div class="scan-summary__rows">
          <div v-for="item in scanResults" :key="item.severity" class="scan-summary__row">
            <span class="scan-summary__label">{{ item.label }}</span>
            <span class="scan-summary__count" :style="{ background: item.bg, color: item.color }">{{ item.count }}</span>
          </div>
        </div>

        <NuxtLink to="/security/vulnerabilities" class="scan-summary__link">
          View All Vulnerabilities
          <UIcon name="i-lucide-external-link" class="w-3.5 h-3.5" />
        </NuxtLink>
      </div>

      <AIInsightCard
        v-if="aiInsights.length"
        title="AI Insights"
        icon="i-lucide-sparkles"
        :items="aiInsights"
      />
    </div>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-primary, #2468ff);
  text-decoration: none;
  transition: opacity 0.15s;
}
.back-link:hover { opacity: 0.8; }
.back-link__sep { font-size: 13px; color: var(--color-muted, #a9b2bf); margin: 0 6px; }
.back-link__current { font-size: 13px; color: var(--color-muted, #a9b2bf); }
.title-bar { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
.title-bar__left { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.title-bar__name { font-size: 22px; font-weight: 700; color: #ffffff; margin: 0; }
.title-bar__meta { display: flex; align-items: center; gap: 16px; font-size: 12px; color: var(--color-muted, #a9b2bf); flex-wrap: wrap; }
.title-bar__message { font-size: 13px; color: var(--color-muted, #a9b2bf); margin: 4px 0 0; }
.title-bar__right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.compact-bar { display: flex; margin-top: 20px;  border-radius: 12px; overflow: hidden; gap:1rem; }
.compact-bar > * { flex: 1; border-right: 1px solid var(--color-border, #26282b); }
.compact-bar > *:last-child { border-right: none; }
.scan-summary { display: flex; flex-direction: column; gap: 16px; padding: 20px; background: var(--color-card, #0e1321); border: 1px solid var(--color-border, #26282b); border-radius: 12px; }
.scan-summary__header { display: flex; align-items: center; gap: 8px; }
.scan-summary__title { font-size: 15px; font-weight: 700; color: #ffffff; margin: 0; }
.scan-summary__rows { display: flex; flex-direction: column; gap: 8px; }
.scan-summary__row { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: rgba(255, 255, 255, 0.02); border-radius: 8px; }
.scan-summary__label { font-size: 13px; color: var(--color-muted, #a9b2bf); }
.scan-summary__count { display: flex; align-items: center; justify-content: center; min-width: 28px; height: 24px; border-radius: 9999px; font-size: 12px; font-weight: 700; padding: 0 8px; }
.scan-summary__link { display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 12px; font-weight: 500; color: var(--color-muted, #a9b2bf); text-decoration: none; transition: color 0.15s; padding-top: 4px; }
.scan-summary__link:hover { color: var(--color-primary, #2468ff); }
.btn { display: inline-flex; align-items: center; gap: 7px; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1px solid transparent; transition: opacity 0.15s, background 0.15s; white-space: nowrap; line-height: 1; }
.btn:hover { opacity: 0.85; }
.btn__icon { width: 14px; height: 14px; flex-shrink: 0; }
.btn--primary { background: var(--color-primary, #2468ff); color: #ffffff; border-color: var(--color-primary, #2468ff); }
.btn--secondary { background: transparent; color: var(--color-muted, #a9b2bf); border-color: var(--color-border, #26282b); }
.btn--secondary:hover { color: #ffffff; background: #1a1d27; }
</style>
