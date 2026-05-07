<template>
  <UApp>
    <div class="flex h-screen overflow-hidden">

      <!-- Sidebar -->
      <aside class="w-60 flex flex-col bg-[var(--color-background)] border-r border-[var(--color-border)]">

        <!-- Logo -->
        <div class="flex h-[70px] items-center gap-2.5 px-4 py-4 border-b border-[var(--color-border)]">
          <img src="../assets/logo.png" alt="duckops logo" class="" />
        </div>


        <!-- Nav Items -->
        <nav class="flex-1 flex flex-col gap-0.5 px-2 pt-3">
          <template v-for="item in items" :key="item.label">

            <!-- Item WITH children (expandable) -->
            <template v-if="item.children">
              <button @click="toggleExpand(item.label)"
                class="flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium text-[var(--color-muted)] hover:text-white hover:bg-[var(--color-card)] transition-all duration-150 cursor-pointer">
                <div class="flex items-center gap-3">
                  <UIcon :name="item.icon" class="w-[18px] h-[18px] shrink-0" />
                  <span>{{ item.label }}</span>
                </div>
                <UIcon name="i-lucide-chevron-down" class="w-4 h-4 transition-transform duration-200"
                  :class="{ 'rotate-180': !expanded.includes(item.label) }" />
              </button>

              <!-- Children -->
              <div v-if="expanded.includes(item.label)" class="flex flex-col gap-0.5 mt-0.5 mb-1 px-2">
                <NuxtLink v-for="child in item.children" :key="child.label" :to="child.to"
                  class="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-[var(--color-muted)] hover:text-white hover:bg-[var(--color-card)] transition-all duration-150"
                  active-class="!bg-[#1a2540] !text-[var(--color-primary)]">
                  <UIcon :name="child.icon" class="w-[16px] h-[16px] shrink-0" />
                  <span>{{ child.label }}</span>
                </NuxtLink>
              </div>
            </template>

            <!-- Regular item (no children) -->
            <NuxtLink v-else :to="item.to"
              class="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-[var(--color-muted)] hover:text-white hover:bg-[var(--color-card)] transition-all duration-150"
              active-class="!bg-[var(--color-primary)] !text-white">
              <UIcon :name="item.icon" class="w-[18px] h-[18px] shrink-0" />
              <span>{{ item.label }}</span>
            </NuxtLink>

          </template>
        </nav>

        <footer class="p-4 border-t border-[var(--color-border)]">
          <div class="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <UIcon name="i-lucide-log-out" class="w-5 h-5 text-[var(--color-muted)]" />
            <span class="text-sm text-[var(--color-muted)]">Logout</span>
          </div>
        </footer>
      </aside>

      <!-- Main content -->
      <main class="flex-1 overflow-auto bg-[var(--color-background)]">
        <header class="h-[70px] border-b border-[var(--color-border)] flex items-center justify-between px-6">

          <!-- Breadcrumb (left) -->
          <nav class="flex items-center gap-1.5">
            <template v-for="(crumb, i) in breadcrumbs" :key="i">
              <NuxtLink
                v-if="crumb.to"
                :to="crumb.to"
                class="text-[13px] text-[var(--color-muted)] hover:text-white transition-colors duration-150"
              >{{ crumb.label }}</NuxtLink>
              <span v-else class="text-[13px] text-white font-medium">{{ crumb.label }}</span>
              <span v-if="i < breadcrumbs.length - 1" class="text-[13px] text-[var(--color-muted)] opacity-50">/</span>
            </template>
          </nav>

          <!-- User profile (right) -->
          <div class="flex items-center gap-4">
            <!-- Notification bell -->
            <button class="header-icon-btn relative">
              <UIcon name="i-lucide-bell" class="w-5 h-5" />
              <span class="header-icon-btn__dot" />
            </button>
            <!-- Help -->
            <button class="header-icon-btn">
              <UIcon name="i-lucide-circle-help" class="w-5 h-5" />
            </button>

            <!-- User -->
            <div class="flex items-center gap-3 ml-2 cursor-pointer">
              <div class="w-9 h-9 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-sm font-bold shrink-0">
                A
              </div>
              <div class="flex flex-col">
                <span class="text-[13px] font-semibold text-white leading-tight">Alex Morgan</span>
                <span class="text-[10px] font-semibold text-[var(--color-primary)] bg-[#0f1f40] px-1.5 py-0.5 rounded w-fit leading-tight">Admin</span>
              </div>
              <UIcon name="i-lucide-chevron-down" class="w-4 h-4 text-[var(--color-muted)]" />
            </div>
          </div>

        </header>
        <UContainer class="p-[16px_24px] max-w-full">
          <slot />
        </UContainer>
      </main>

    </div>
  </UApp>
</template>

<script setup>
import { ref, computed } from 'vue'

const route = useRoute()

const expanded = ref([])

function toggleExpand(label) {
  const idx = expanded.value.indexOf(label)
  if (idx === -1) {
    expanded.value.push(label)
  } else {
    expanded.value.splice(idx, 1)
  }
}

// ── Route-to-breadcrumb mapping ────────────────────────────────────
const routeLabelMap = {
  '': 'Home',
  'pipelines': 'Pipeline',
  'security': 'Security',
  'scanning': 'Scanning',
  'vulnerabilities': 'Vulnerabilities',
  'projects': 'Projects',
  'reports': 'Reports',
  'settings': 'Settings',
  'general': 'General',
  'permissions': 'Permissions',
}

const breadcrumbs = computed(() => {
  const segments = route.path.split('/').filter(Boolean)
  const crumbs = [{ label: 'Home', to: '/' }]

  let path = ''
  segments.forEach((seg, i) => {
    path += `/${seg}`
    const isLast = i === segments.length - 1
    crumbs.push({
      label: routeLabelMap[seg] || seg.charAt(0).toUpperCase() + seg.slice(1),
      to: isLast ? undefined : path,
    })
  })

  return crumbs
})

const items = [
  {
    label: 'Dashboard',
    icon: 'i-lucide-layout-dashboard',
    to: '/',
  },
  {
    label: 'Pipelines',
    icon: 'i-lucide-git-branch',
    to: '/pipelines',
  },
  {
    label: 'Security',
    icon: 'i-lucide-shield',
    children: [
      { label: 'Scanning', icon: 'i-lucide-scan-line', to: '/security/scanning' },
      { label: 'Vulnerabilities', icon: 'i-lucide-triangle-alert', to: '/security/vulnerabilities' },
    ],
  },
  {
    label: 'Projects',
    icon: 'i-lucide-folder-git-2',
    to: '/projects',
  },
  {
    label: 'Reports',
    icon: 'i-lucide-file-text',
    to: '/reports',
  },
  {
    label: 'Settings',
    icon: 'i-lucide-settings',
    children: [
      { label: 'General', icon: 'i-lucide-settings', to: '/settings/general' },
      { label: 'Permissions', icon: 'i-lucide-users', to: '/settings/permissions' },
    ],
  },
]
</script>

<style scoped>
.header-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: transparent;
  border: none;
  color: var(--color-muted, #a9b2bf);
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
}

.header-icon-btn:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.05);
}

.header-icon-btn__dot {
  position: absolute;
  top: 6px;
  right: 7px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #f59e0b;
  border: 1.5px solid var(--color-background, #060b19);
}
</style>
