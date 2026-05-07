<script setup>
import { ref } from 'vue'
import Card from '../../components/Card.vue'

const route = useRoute()
const pipelineId = route.params.id

// ── Mock pipeline data ──────────────────────────────────────────────
const pipeline = ref({
  repo: 'backend-api-service',
  branch: 'feature/auth-v2',
  commitHash: '8a2f9c1',
  date: '2024-01-15  14:32:18',
  author: 'Alex Chen',
  message: 'feat: implement OAuth2 authentication flow',
  status: 'passed',
})

// ── Compact stat cards ──────────────────────────────────────────────
const compactStats = [
  { title: 'Duration', icon: 'i-lucide-clock', iconColor: '#6366f1', value: '4m 32s' },
  { title: 'Trigger', icon: 'i-lucide-git-pull-request', iconColor: '#a78bfa', value: 'Pull Request' },
  { title: 'Security', icon: 'i-lucide-shield', iconColor: '#22c55e', value: 'Passed', valueColor: '#22c55e' },
  { title: 'AI Optimized', icon: 'i-lucide-sparkles', iconColor: '#f59e0b', value: 'Yes' },
  { title: 'Time Saved', icon: 'i-lucide-zap', iconColor: '#22c55e', value: '1m 24s' },
]

// ── Timeline steps ──────────────────────────────────────────────────
const timelineSteps = [
  { name: 'Build', startedAt: '14:32:18', duration: '1m 12s', status: 'done' },
  { name: 'Test', startedAt: '14:33:30', duration: '1m 45s', status: 'done' },
  { name: 'Security Scan', startedAt: '14:35:15', duration: '0m 52s', status: 'done' },
  { name: 'Deploy', startedAt: '14:36:07', duration: '0m 43s', status: 'done' },
]

// ── Security scan results ───────────────────────────────────────────
const scanResults = [
  { severity: 'critical', label: 'Critical', count: 0, color: '#ef4444', bg: '#2d1515' },
  { severity: 'high', label: 'High', count: 0, color: '#f97316', bg: '#2d1e10' },
  { severity: 'medium', label: 'Medium', count: 2, color: '#eab308', bg: '#2d2a10' },
  { severity: 'low', label: 'Low', count: 5, color: '#22c55e', bg: '#0f2d1a' },
]

// ── AI insights ─────────────────────────────────────────────────────
const aiInsights = [
  {
    title: 'Build cache optimization applied',
    description: 'Reduced build time by 34% using layer caching',
    meta: 'Saved 1m 24s',
    dotColor: '#a78bfa',
  },
  {
    title: 'Consider parallel test execution',
    description: 'Tests could run 40% faster with parallelization',
    meta: 'Potential 42s savings',
    dotColor: '#a78bfa',
  },
  {
    title: 'Auto-updated 2 dependencies',
    description: 'lodash 4.17.20 → 4.17.21, axios 0.21.1 → 0.21.4',
    meta: 'Fixed medium vulnerabilities',
    dotColor: '#a78bfa',
  },
]

// ── Build logs ──────────────────────────────────────────────────────
const logs = {
  Build: [
    '> Installing dependencies...',
    '> npm ci --legacy-peer-deps',
    '✓ Installed 1,247 packages in 32s',
    '> Building application...',
    '> tsc --build',
    '✓ TypeScript compilation successful',
    '> Building Docker image...',
    '✓ Image built: backend-api:a3f2b1c',
  ],
  Test: [
    '> Running unit tests...',
    '> jest --coverage --ci',
    '✓ 142 tests passed',
    '✗ 0 tests failed',
    '> Coverage: 87.4%',
    '✓ All test suites passed',
  ],
  'Security Scan': [
    '> Scanning dependencies...',
    '> Checking for known CVEs...',
    '✓ 0 critical vulnerabilities',
    '✓ 0 high vulnerabilities',
    '> Found 2 medium issues',
    '> Found 5 low issues',
    '✓ Security scan complete',
  ],
  Deploy: [
    '> Deploying to staging...',
    '> kubectl apply -f k8s/staging/',
    '✓ Deployment created',
    '> Waiting for rollout...',
    '✓ Rollout complete',
    '✓ Health check passed',
  ],
}

// ── Status config ───────────────────────────────────────────────────
const statusConfig = {
  passed: { label: 'Passed', bg: '#163d2e', color: '#22c55e' },
  failed: { label: 'Failed', bg: '#2d1515', color: '#ef4444' },
  running: { label: 'Running', bg: '#0f1f40', color: '#2468ff' },
}

const currentStatus = statusConfig[pipeline.value.status] || statusConfig.passed
</script>

<template>
  <!-- Back navigation -->
  <div class="mb-6">
    <NuxtLink to="/pipelines" class="back-link">
      <UIcon name="i-lucide-arrow-left" class="w-4 h-4" />
      Pipelines
    </NuxtLink>
    <span class="back-link__sep">›</span>
    <span class="back-link__current">{{ pipeline.repo }}</span>
  </div>

  <!-- Title bar -->
  <div class="title-bar">
    <div class="title-bar__left">
      <div class="flex items-center gap-3 flex-wrap">
        <h1 class="title-bar__name">{{ pipeline.repo }}</h1>
        <StatusBadge :label="currentStatus.label" :color="currentStatus.color" :bg="currentStatus.bg" :dot="true"
          :icon="pipeline.status === 'passed' ? 'i-lucide-check' : ''" />
      </div>
      <div class="title-bar__meta">
        <span class="flex items-center gap-1">
          <UIcon name="i-lucide-git-branch" class="w-3.5 h-3.5" />
          {{ pipeline.branch }}
        </span>
        <span class="flex items-center gap-1">
          <UIcon name="i-lucide-hash" class="w-3.5 h-3.5" />
          {{ pipeline.commitHash }}
        </span>
        <span class="flex items-center gap-1">
          <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5" />
          {{ pipeline.date }}
        </span>
      </div>
      <p class="title-bar__message">{{ pipeline.author }}: {{ pipeline.message }}</p>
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

  <!-- Compact stat bar -->
  <div class="compact-bar">
    <Card v-for="(stat, i) in compactStats" :key="i" size="compact" v-bind="stat" />
  </div>

  <!-- Two-column body -->
  <div class="grid grid-cols-1 lg:grid-cols-5 gap-4 mt-4">

    <!-- Left column (3/5) -->
    <div class="lg:col-span-3 flex flex-col gap-4">
      <ExecutionTimeline :steps="timelineSteps" />
      <LogViewer :logs="logs" />
    </div>

    <!-- Right column (2/5) -->
    <div class="lg:col-span-2 flex flex-col gap-4">

      <!-- Security Scan summary -->
      <div class="scan-summary">
        <div class="scan-summary__header">
          <UIcon name="i-lucide-shield" class="w-5 h-5 text-white" />
          <h3 class="scan-summary__title">Security Scan</h3>
        </div>

        <div class="scan-summary__rows">
          <div v-for="item in scanResults" :key="item.severity" class="scan-summary__row">
            <span class="scan-summary__label">{{ item.label }}</span>
            <span class="scan-summary__count" :style="{ background: item.bg, color: item.color }">{{ item.count
              }}</span>
          </div>
        </div>

        <NuxtLink to="/security/vulnerabilities" class="scan-summary__link">
          View All Vulnerabilities
          <UIcon name="i-lucide-external-link" class="w-3.5 h-3.5" />
        </NuxtLink>
      </div>

      <!-- AI Insights -->
      <AIInsightCard title="AI Insights" icon="i-lucide-sparkles" :items="aiInsights" />
    </div>

  </div>
</template>

<style scoped>
/* Back nav */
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

.back-link:hover {
  opacity: 0.8;
}

.back-link__sep {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
  margin: 0 6px;
}

.back-link__current {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
}

/* Title bar */
.title-bar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.title-bar__left {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.title-bar__name {
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.title-bar__meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
  flex-wrap: wrap;
}

.title-bar__message {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
  margin: 4px 0 0;
}

.title-bar__right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

/* Compact stat bar */
.compact-bar {
  display: flex;
  margin-top: 20px;
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
  overflow: hidden;
}

.compact-bar>* {
  flex: 1;
  border-right: 1px solid var(--color-border, #26282b);
}

.compact-bar>*:last-child {
  border-right: none;
}

/* Security scan summary */
.scan-summary {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
}

.scan-summary__header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.scan-summary__title {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.scan-summary__rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.scan-summary__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 8px;
}

.scan-summary__label {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
}

.scan-summary__count {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 24px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 700;
  padding: 0 8px;
}

.scan-summary__link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-muted, #a9b2bf);
  text-decoration: none;
  transition: color 0.15s;
  padding-top: 4px;
}

.scan-summary__link:hover {
  color: var(--color-primary, #2468ff);
}

/* Buttons (reuse from PageHeader pattern) */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid transparent;
  transition: opacity 0.15s, background 0.15s;
  white-space: nowrap;
  line-height: 1;
}

.btn:hover {
  opacity: 0.85;
}

.btn__icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.btn--primary {
  background: var(--color-primary, #2468ff);
  color: #ffffff;
  border-color: var(--color-primary, #2468ff);
}

.btn--secondary {
  background: transparent;
  color: var(--color-muted, #a9b2bf);
  border-color: var(--color-border, #26282b);
}

.btn--secondary:hover {
  color: #ffffff;
  background: #1a1d27;
}
</style>
