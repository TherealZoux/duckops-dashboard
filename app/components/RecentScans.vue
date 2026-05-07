<template>
  <div class="flex flex-col gap-3 p-4 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl">

    <!-- Header -->
    <div class="flex items-center justify-between">
      <span class="text-sm font-semibold text-white">Recent Security Scans</span>
      <button class="text-[11px] text-[var(--color-primary)] hover:underline cursor-pointer">View All</button>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="w-full text-xs border-collapse">
        <thead>
          <tr>
            <th
              v-for="col in columns"
              :key="col"
              class="text-left text-[11px] font-medium text-[var(--color-muted)] uppercase tracking-wider pb-2 pr-4 last:pr-0"
            >{{ col }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(scan, i) in scans"
            :key="i"
            class="border-t border-[var(--color-border)] hover:bg-white/[0.02] transition-colors duration-150"
          >
            <!-- Repository -->
            <td class="py-3 pr-4">
              <div class="flex items-center gap-2.5">
                <div
                  class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold"
                  :style="{ background: scan.repoBg, color: scan.repoColor }"
                >{{ scan.repoInitial }}</div>
                <div class="flex flex-col gap-0.5">
                  <span class="text-xs font-medium text-white">{{ scan.repo }}</span>
                  <span class="text-[10px] text-[var(--color-muted)]">{{ scan.lang }}</span>
                </div>
              </div>
            </td>

            <!-- Branch -->
            <td class="py-3 pr-4">
              <div class="flex flex-col gap-0.5">
                <div class="flex items-center gap-1">
                  <UIcon name="i-lucide-git-branch" class="w-3 h-3 text-[var(--color-muted)]" />
                  <span class="text-white">{{ scan.branch }}</span>
                </div>
                <span class="text-[10px] text-[var(--color-muted)] pl-4">{{ scan.commit }}</span>
              </div>
            </td>

            <!-- Status -->
            <td class="py-3 pr-4">
              <span
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium"
                :style="{ background: scan.statusBg, color: scan.statusColor }"
              >
                <span class="w-1.5 h-1.5 rounded-full" :style="{ background: scan.statusColor }" />
                {{ scan.status }}
              </span>
            </td>

            <!-- Vulns -->
            <td class="py-3 pr-4">
              <div v-if="scan.vulns.length" class="flex items-center gap-1">
                <span
                  v-for="v in scan.vulns"
                  :key="v.label"
                  class="px-1.5 py-0.5 rounded text-[10px] font-bold"
                  :style="{ background: v.bg, color: v.color }"
                >{{ v.label }}</span>
              </div>
              <span v-else class="text-[var(--color-muted)]">0 Issues</span>
            </td>

            <!-- Time -->
            <td class="py-3 text-[var(--color-muted)] whitespace-nowrap">{{ scan.time }}</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script setup>
const columns = ['Repository', 'Branch', 'Status', 'Vulns', 'Time']

const scans = [
  {
    repo: 'backend-api',
    lang: 'Node.js',
    repoInitial: 'BA',
    repoBg: '#1a2540',
    repoColor: '#60a5fa',
    branch: 'main',
    commit: '#e4f2e1c',
    status: 'Passed',
    statusBg: '#163d2e',
    statusColor: '#22c55e',
    vulns: [],
    time: '2 mins ago',
  },
  {
    repo: 'payment-gateway',
    lang: 'Python',
    repoInitial: 'PG',
    repoBg: '#2d1a40',
    repoColor: '#a78bfa',
    branch: 'feat/stripe',
    commit: '#fb2c4d91',
    status: 'Failed',
    statusBg: '#2d1515',
    statusColor: '#ef4444',
    vulns: [
      { label: '2C', bg: '#2d1515', color: '#ef4444' },
      { label: '4H', bg: '#2d1e10', color: '#f97316' },
    ],
    time: '15 mins ago',
  },
  {
    repo: 'user-dashboard',
    lang: 'React',
    repoInitial: 'UD',
    repoBg: '#1e2a1a',
    repoColor: '#4ade80',
    branch: 'fix/login-bug',
    commit: '#e41a50',
    status: 'Warning',
    statusBg: '#2d2210',
    statusColor: '#f59e0b',
    vulns: [
      { label: '3M', bg: '#1a2230', color: '#3b82f6' },
      { label: '1L', bg: '#1a2230', color: '#a9b2bf' },
    ],
    time: '42 mins ago',
  },
]
</script>
