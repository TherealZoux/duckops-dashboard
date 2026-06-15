<script setup>
import { onMounted } from 'vue'
import { useProjectStore } from '~/stores/projects'

const projectStore = useProjectStore()

onMounted(() => {
  projectStore.fetchAll()
  projectStore.fetchStats()
})
</script>

<template>
  <PageHeader title="Projects" description="Manage your security-scanned projects and repositories" />

  <div class="mt-4">
    <div v-if="projectStore.isLoading" class="text-center py-12 text-[var(--color-muted)] text-sm">
      Loading projects...
    </div>

    <div v-else-if="projectStore.list.length === 0" class="text-center py-12 text-[var(--color-muted)] text-sm border border-[var(--color-border)] rounded-xl bg-[var(--color-card)]">
      <UIcon name="i-lucide-folder-open" class="w-10 h-10 mx-auto mb-3 opacity-40" />
      <p>No projects found. Create your first project to get started.</p>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="project in projectStore.list" :key="project.uuid"
        class="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5 hover:border-[var(--color-primary)]/40 transition-colors cursor-pointer">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-lg bg-[#0f1f40] flex items-center justify-center">
            <UIcon name="i-lucide-folder" class="w-5 h-5 text-[var(--color-primary)]" />
          </div>
          <div>
            <h3 class="text-sm font-semibold text-white">{{ project.name }}</h3>
            <p class="text-[11px] text-[var(--color-muted)]">{{ project.language || 'N/A' }}</p>
          </div>
        </div>
        <div class="flex items-center gap-3 text-[11px] text-[var(--color-muted)]">
          <span class="flex items-center gap-1">
            <span class="w-2 h-2 rounded-full"
              :class="project.health_status === 'healthy' ? 'bg-[#22c55e]' : project.health_status === 'at_risk' ? 'bg-[#f97316]' : 'bg-[#ef4444]'">
            </span>
            {{ project.health_status || 'unknown' }}
          </span>
          <span>Score: {{ project.health_score ?? '—' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
