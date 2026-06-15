<script setup>
import { ref, computed, onMounted } from 'vue'
import Card from '../../components/Card.vue'
import Select from 'primevue/select'
import { useVulnerabilityStore } from '~/stores/vulnerabilities'

const vulnStore = useVulnerabilityStore()

onMounted(() => {
  vulnStore.fetchAll()
  vulnStore.fetchStats()
  vulnStore.fetchTrends()
})

const statCards = computed(() => [
  {
    title: 'TOTAL OPEN',
    icon: 'i-lucide-shield',
    iconColor: '#3b82f6',
    iconBg: '#0f1f40',
    value: vulnStore.stats?.total?.toString() || '87',
    accent: '#3b82f6',
    trend: { direction: 'up', text: '+5 this week', color: '#ef4444' },
  },
  {
    title: 'CRITICAL',
    icon: 'i-lucide-triangle-alert',
    iconColor: '#ef4444',
    iconBg: '#2d1515',
    value: vulnStore.stats?.by_severity?.find(s => s.severity === 'critical')?.count?.toString() || '5',
    accent: '#ef4444',
    trend: { direction: 'up', text: '+2 new', color: '#ef4444' },
  },
  {
    title: 'MEAN TIME TO FIX',
    icon: 'i-lucide-clock',
    iconColor: '#3b82f6',
    iconBg: '#0f1f40',
    value: '4.2d',
    trend: { direction: 'down', text: '-3% vs last month', color: '#22c55e' },
  },
  {
    title: 'AUTO-FIXED',
    icon: 'i-lucide-zap',
    iconColor: '#22c55e',
    iconBg: '#163d2e',
    value: '55',
    subtitle: 'This week',
  },
])

const activeFilter = ref('all')
const filterTabs = computed(() => {
  const counts = vulnStore.stats?.by_severity || []
  return [
    { key: 'all', label: 'All', count: vulnStore.stats?.total || 5 },
    { key: 'critical', label: 'Critical', count: counts.find(s => s.severity === 'critical')?.count || 2 },
    { key: 'high', label: 'High', count: counts.find(s => s.severity === 'high')?.count || 1 },
    { key: 'medium', label: 'Medium', count: counts.find(s => s.severity === 'medium')?.count || 1 },
    { key: 'low', label: 'Low', count: counts.find(s => s.severity === 'low')?.count || 1 },
  ]
})

const sortBy = ref('risk')
const sortOptions = [
  { label: 'Risk Score', value: 'risk' },
  { label: 'CVSS', value: 'cvss' },
  { label: 'EPSS', value: 'epss' },
  { label: 'Newest', value: 'newest' },
]

const searchQuery = ref('')

const mockVulnerabilities = [
  { cveId: 'CVE-2024-3094', severity: 'critical', cvss: 10, description: 'Backdoor in xz/liblzma allowing unauthorized SSH access via supply chain compromise.', packageName: 'xz-utils', currentVersion: '5.6.0', fixVersion: '5.4.6', project: 'infrastructure-terraform', env: 'PRODUCTION', timeAgo: '1h ago', epss: 97, exploitStatus: 'Active attack' },
  { cveId: 'CVE-2024-21412', severity: 'critical', cvss: 9.8, description: 'Buffer overflow in OpenSSL allowing remote code execution via crafted TLS handshake.', packageName: 'openssl', currentVersion: '1.1.1t', fixVersion: '1.1.1u', project: 'payment-service', env: 'PRODUCTION', timeAgo: '2h ago', epss: 94, exploitStatus: 'Active attack' },
  { cveId: 'CVE-2024-29944', severity: 'high', cvss: 8.1, description: 'Path traversal vulnerability in Express static file serving.', packageName: 'express', currentVersion: '4.17.1', fixVersion: '4.19.2', project: 'acme-web-platform', env: 'Production', timeAgo: '5d ago', epss: 38, exploitStatus: 'Exploit Available' },
  { cveId: 'CVE-2024-3232', severity: 'medium', cvss: 5.3, description: 'Information leak in SSH handshake protocol implementation.', packageName: 'ssh2', currentVersion: '1.11.0', fixVersion: '1.15.0', project: 'auth-microservice', env: 'Production', timeAgo: '1w ago', epss: 12, exploitStatus: 'No Known-Exploit' },
  { cveId: 'CVE-2024-24758', severity: 'low', cvss: 3.9, description: 'Proxy-Authorization header not cleared on cross-origin redirect.', packageName: 'undici', currentVersion: '5.28.2', fixVersion: '5.28.4', project: 'payment-service', env: 'Staging', timeAgo: '1m ago', epss: 1, exploitStatus: 'No Known-Exploit' },
]

const vulnerabilities = computed(() => {
  if (vulnStore.list.length > 0) {
    return vulnStore.list.map(v => ({
      cveId: v.cve_id || v.uuid,
      severity: v.severity,
      cvss: v.cvss_score,
      description: v.title,
      packageName: v.package_name || '—',
      currentVersion: v.package_version || '—',
      fixVersion: v.fixed_version || '—',
      project: v.project_id || 'unknown',
      env: 'Production',
      timeAgo: v.detected_at ? new Date(v.detected_at).toLocaleDateString() : '—',
      epss: v.epss_score,
      exploitStatus: v.exploit_status || 'Unknown',
    }))
  }
  return mockVulnerabilities
})

const filteredVulns = computed(() => {
  let result = vulnerabilities.value
  if (activeFilter.value !== 'all') {
    result = result.filter(v => v.severity === activeFilter.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    result = result.filter(v =>
      v.cveId.toLowerCase().includes(q) ||
      v.packageName.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q)
    )
  }
  return result
})

const selectedVuln = ref(null)

function onSelectVuln(vuln) {
  selectedVuln.value = selectedVuln.value?.cveId === vuln.cveId ? null : vuln
}
</script>

<template>
  <PageHeader
    title="Vulnerabilities"
    description="AI-prioritized security findings and automated remediation"
    :primaryAction="{ label: 'Auto-Fix All Critical', icon: 'sparkles' }"
  />

  <div class="space-y-4 mt-4">
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card v-for="(item, i) in statCards" :key="i" v-bind="item" />
    </div>

    <div class="flex items-center justify-between gap-4 flex-wrap">
      <FilterTabs :tabs="filterTabs" v-model="activeFilter" />
      <div class="flex items-center gap-3">
        <Select v-model="sortBy" :options="sortOptions" optionLabel="label" optionValue="value" class="sort-select" />
        <div class="search-input">
          <UIcon name="i-lucide-search" class="search-input__icon" />
          <input v-model="searchQuery" type="text" placeholder="Search CVE, package..." class="search-input__field" />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2 flex flex-col gap-3">
        <VulnerabilityListItem
          v-for="vuln in filteredVulns"
          :key="vuln.cveId"
          v-bind="vuln"
          :selected="selectedVuln?.cveId === vuln.cveId"
          @select="onSelectVuln(vuln)"
        />
        <div v-if="filteredVulns.length === 0" class="text-center py-12 text-[var(--color-muted)] text-sm">
          No vulnerabilities match the current filters.
        </div>
      </div>
      <VulnerabilityDetailPanel :vulnerability="selectedVuln" />
    </div>
  </div>
</template>

<style scoped>
.search-input {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 8px;
  min-width: 200px;
}
.search-input__icon { width: 16px; height: 16px; color: var(--color-muted, #a9b2bf); flex-shrink: 0; }
.search-input__field { background: transparent; border: none; outline: none; color: #ffffff; font-size: 13px; width: 100%; }
.search-input__field::placeholder { color: var(--color-muted, #a9b2bf); }
:deep(.p-select) { background: var(--color-card, #0e1321); border: 1px solid var(--color-border, #26282b); border-radius: 8px; padding: 6px 12px; font-size: 13px; color: #ffffff; min-width: 120px; cursor: pointer; }
:deep(.p-select:hover) { border-color: var(--color-primary); }
:deep(.p-select-label) { color: #ffffff; font-size: 13px; padding: 0; }
:deep(.p-select-dropdown) { color: var(--color-muted); }
:deep(.p-select-overlay) { background: #0e1321; border: 1px solid var(--color-border); border-radius: 8px; }
:deep(.p-select-option) { font-size: 13px; color: var(--color-muted); padding: 8px 14px; }
:deep(.p-select-option:hover),
:deep(.p-select-option.p-select-option-selected) { background: #1a2540; color: #ffffff; }
</style>
