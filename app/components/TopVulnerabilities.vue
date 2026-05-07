<template>
  <div class="flex flex-col gap-3 p-4 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl">

    <!-- Header -->
    <span class="text-sm font-semibold text-white">Top Vulnerabilities</span>

    <!-- CVE List -->
    <div class="flex flex-col gap-2">
      <div
        v-for="(cve, i) in vulnerabilities"
        :key="i"
        class="flex items-center justify-between gap-3 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-primary)]/5 transition-all duration-150 cursor-pointer group"
      >
        <div class="flex flex-col gap-1 min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold text-white">{{ cve.id }}</span>
            <span
              class="text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide"
              :style="{ background: cve.severityBg, color: cve.severityColor }"
            >{{ cve.severity }}</span>
          </div>
          <p class="text-[11px] text-[var(--color-muted)] m-0 leading-snug">{{ cve.description }}</p>
        </div>
        <UIcon
          name="i-lucide-chevron-right"
          class="w-4 h-4 text-[var(--color-muted)] shrink-0 group-hover:text-white transition-colors"
        />
      </div>
    </div>

    <!-- Footer CTA -->
    <button class="w-full py-2 text-xs font-medium text-[var(--color-muted)] border border-[var(--color-border)] rounded-lg hover:text-white hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-primary)]/5 transition-all duration-150 cursor-pointer">
      View All Vulnerabilities
    </button>

  </div>
</template>

<script setup>
const vulnerabilities = [
  {
    id: 'CVE-2024-2111',
    severity: 'Critical',
    severityBg: '#2d1515',
    severityColor: '#ef4444',
    description: 'Buffer overflow in OpenSSL affecting 3 repos',
  },
  {
    id: 'CVE-2023-5241',
    severity: 'High',
    severityBg: '#2d1e10',
    severityColor: '#f97316',
    description: 'Improper input validation in Express.js',
  },
]
</script>
