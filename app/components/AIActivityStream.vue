<template>
  <div class="flex flex-col gap-3 p-4 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl">

    <!-- Header -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-bot" class="w-4 h-4 text-[var(--color-primary)]" />
        <span class="text-sm font-semibold text-white">AI Activity Stream</span>
      </div>
      <button class="text-[11px] text-[var(--color-primary)] hover:underline cursor-pointer">View Log</button>
    </div>

    <!-- Events -->
    <div class="flex flex-col gap-0.5">
      <div
        v-for="(event, i) in events"
        :key="i"
        class="flex items-start gap-3 py-2.5 border-b border-[var(--color-border)] last:border-0"
      >
        <!-- Dot -->
        <span
          class="mt-1.5 w-2 h-2 rounded-full shrink-0"
          :style="{ background: event.color }"
        />

        <!-- Content -->
        <div class="flex flex-col gap-0.5 min-w-0 flex-1">
          <p class="text-xs text-[var(--color-muted)] m-0 leading-relaxed">
            {{ event.action }}
            <span
              v-if="event.tag"
              class="inline-block px-1.5 py-0.5 rounded text-[10px] font-medium mx-0.5 align-middle"
              :style="{ background: event.tagBg, color: event.tagColor }"
            >{{ event.tag }}</span>
            {{ event.suffix }}
            <NuxtLink
              v-if="event.link"
              to="#"
              class="font-medium hover:underline"
              :style="{ color: event.linkColor || '#2468ff' }"
            >{{ event.link }}</NuxtLink>
          </p>
          <span class="text-[11px] text-[var(--color-muted)] opacity-60">{{ event.time }}</span>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
const events = [
  {
    color: '#2468ff',
    action: 'Auto-patched',
    tag: 'lodash',
    tagBg: '#1a2540',
    tagColor: '#60a5fa',
    suffix: 'in',
    link: 'frontend-repo',
    linkColor: '#2468ff',
    time: '2 mins ago',
  },
  {
    color: '#ef4444',
    action: 'Blocked deployment to',
    link: 'Production',
    linkColor: '#ef4444',
    suffix: 'due to Critical CVE',
    time: '15 mins ago',
  },
  {
    color: '#22c55e',
    action: 'Verified fix for',
    tag: 'CVE-2023-4433',
    tagBg: '#163d2e',
    tagColor: '#22c55e',
    time: '1 hour ago',
  },
  {
    color: '#f59e0b',
    action: 'Flagged suspicious dependency in',
    link: 'payment-service',
    linkColor: '#f59e0b',
    time: '3 hours ago',
  },
  {
    color: '#a9b2bf',
    action: 'Scan completed for',
    link: 'feature/auth-v2',
    linkColor: '#a9b2bf',
    time: '5 hours ago',
  },
]
</script>
