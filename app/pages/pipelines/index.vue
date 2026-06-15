<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePipelineStore } from '~/stores/pipelines'

const pipelineStore = usePipelineStore()

onMounted(() => {
  pipelineStore.fetchAll()
  pipelineStore.fetchStats()
})

const breadcrumb  = [{ label: 'Home', to: '/' }, { label: 'Pipeline' }]
const search      = ref('')
const currentPage = ref(1)
const perPage     = 6

const allRows = computed(() => {
  if (pipelineStore.list.length > 0) {
    return pipelineStore.list.map((p) => ({
      uuid: p.uuid,
      repo: p.project_id || 'unknown',
      branch: p.branch_name || 'main',
      status: p.status,
      vulns: p.vuln_status === 'clean' ? 'passed' : p.vuln_status === 'vulnerable' ? [{ label: 'Vulns', bg: '#2d1515', color: '#ef4444' }] : 'scanning',
      authorHandle: p.actor_id ? `@${p.actor_id.slice(0, 5)}` : '@system',
      commit: p.commit_hash?.slice(0, 7) || '—',
      duration: p.duration_seconds ? `${Math.floor(p.duration_seconds / 60)}m ${p.duration_seconds % 60}s` : null,
    }))
  }
  return  []
})


const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return allRows.value
  return allRows.value.filter(r =>
    r.repo.includes(q) || r.branch.includes(q) || r.commit.toLowerCase().includes(q)
  )
})

const rows = computed(() =>
  filtered.value.slice((currentPage.value - 1) * perPage, currentPage.value * perPage)
)

const columns = [
  { key: 'branch',   label: 'Branch' },
  { key: 'status',   label: 'Status' },
  { key: 'vulns',    label: 'Vulns' },
  { key: 'commit',   label: 'Commit' },
  { key: 'duration', label: 'Duration' },
  { key: 'actions',  label: 'Actions', align: 'right' },
]

const statusMap = {
  running: { label: 'Running', bg: '#0f1f40', color: '#2468ff' },
  success: { label: 'Success', bg: '#163d2e', color: '#22c55e' },
  failed:  { label: 'Failed',  bg: '#2d1515', color: '#ef4444' },
}

function onSearch(q) { search.value = q; currentPage.value = 1 }
</script>

<template>
  <PageHeader
    title="Pipelines"
    description="Monitor CI/CD security automation and agent performance."
    :breadcrumb="breadcrumb"
    :primaryAction="{ label: 'New Pipeline', icon: 'plus' }"
    :showFilters="true"
    searchPlaceholder="Search name, commit, or branch..."
    @search="onSearch"
  />

  <div class="mt-4">
    <AppTable
      :columns="columns"
      :rows="rows"
      v-model:currentPage="currentPage"
      :perPage="perPage"
      :total="filtered.length"
      itemLabel="pipelines"
    >

      <template #cell-branch="{ row }">
        <div class="flex flex-col gap-0.5">
          <span class="font-semibold text-white">{{ row.repo }}</span>
          <div class="flex items-center gap-1 text-[var(--color-muted)]">
            <UIcon name="i-lucide-git-branch" class="w-3 h-3 shrink-0" />
            <span class="text-[11px]">{{ row.branch }}</span>
          </div>
        </div>
      </template>

      <template #cell-status="{ row }">
        <span
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
          :style="{ background: statusMap[row.status].bg, color: statusMap[row.status].color }"
        >
          <span
            class="w-1.5 h-1.5 rounded-full"
            :class="row.status === 'running' ? 'animate-pulse' : ''"
            :style="{ background: statusMap[row.status].color }"
          />
          {{ statusMap[row.status].label }}
        </span>
      </template>

      <template #cell-vulns="{ row }">
        <div v-if="row.vulns === 'scanning'" class="flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-[#2468ff] animate-pulse" />
          <span class="text-[11px] text-[#2468ff]">Scanning...</span>
        </div>
        <span
          v-else-if="row.vulns === 'passed'"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#163d2e] text-[#22c55e]"
        >
          <UIcon name="i-lucide-check-circle" class="w-3 h-3" />
          Passed
        </span>
        <span v-else-if="row.vulns === 'skipped'" class="text-[11px] text-[var(--color-muted)]">
          — Skipped
        </span>
        <div v-else class="flex items-center gap-1">
          <span
            v-for="v in row.vulns"
            :key="v.label"
            class="px-1.5 py-0.5 rounded text-[10px] font-bold"
            :style="{ background: v.bg, color: v.color }"
          >{{ v.label }}</span>
        </div>
      </template>

      <template #cell-commit="{ row }">
        <div class="flex flex-col gap-0.5">
          <div class="flex items-center gap-1.5">
            <UIcon name="i-lucide-circle-user" class="w-3.5 h-3.5 text-[var(--color-muted)] shrink-0" />
            <span class="text-xs text-white">{{ row.authorHandle }}</span>
          </div>
          <span class="text-[11px] text-[var(--color-muted)] pl-5">{{ row.commit }}</span>
        </div>
      </template>

      <template #cell-duration="{ row }">
        <span class="text-xs text-[var(--color-muted)]">{{ row.duration ?? '—:—:——' }}</span>
      </template>

      <template #cell-actions="{ row }">
        <NuxtLink
          :to="`/pipelines/${row.uuid}`"
          class="text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors duration-150 cursor-pointer"
        >Details</NuxtLink>
      </template>

    </AppTable>
  </div>
</template>
