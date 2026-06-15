<script setup>
import { ref, computed, onMounted } from 'vue'
import { useWorkspaceStore } from '~/stores/workspaces'
import { useSettingsStore } from '~/stores/settings'

const workspaceStore = useWorkspaceStore()
const settingsStore = useSettingsStore()

onMounted(() => {
  settingsStore.fetchRoles()
  settingsStore.fetchUsers()
})

const activeTab = ref('team')

const settingsTabs = [
  { key: 'team', label: 'Team Members', icon: 'i-lucide-users' },
  { key: 'integrations', label: 'Intergrations', icon: 'i-lucide-puzzle' },
  { key: 'organization', label: 'Organization Settings', icon: 'i-lucide-globe' },
]

const members = computed(() => {
  if (settingsStore.users.length > 0) {
    return settingsStore.users.map((u) => ({
      name: u.display_name || u.username,
      email: u.email,
      initials: (u.display_name || u.username).charAt(0).toUpperCase(),
      avatarColor: '#2468ff',
      role: 'member',
      lastActive: '—',
    }))
  }
  return mockMembers
})

const mockMembers = [
  { name: 'Abdo Zyber', email: 'Abdo@example.com', initials: 'A', avatarColor: '#2468ff', role: 'admin', lastActive: 'Now' },
  { name: 'Ahmed Hossam', email: 'Ahmed@example.com', initials: 'A', avatarColor: '#2468ff', role: 'developer', lastActive: '2h ago' },
  { name: 'Moaz Mohamed', email: 'Moaz@example.com', initials: 'M', avatarColor: '#6366f1', role: 'developer', lastActive: '5h ago' },
  { name: 'Omar Abd-Al Atty', email: 'Omar@example.com', initials: 'O', avatarColor: '#6b7280', role: 'member', lastActive: '1d ago' },
]

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'lastActive', label: 'Last Active' },
  { key: 'actions', label: 'Actions', align: 'right' },
]
</script>

<template>
  <PageHeader title="Settings" description="Manage your team, integrations, and preferences" />

  <div class="mt-4">
    <SettingsTabs :tabs="settingsTabs" v-model="activeTab" />

    <div v-if="activeTab === 'team'" class="mt-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold text-white">Team Members</h2>
        <button class="btn btn--primary">
          <UIcon name="i-lucide-user-plus" class="btn__icon" />
          Invite Member
        </button>
      </div>

      <AppTable :columns="columns" :rows="members" :perPage="10" :total="members.length" :currentPage="1" itemLabel="members">
        <template #cell-name="{ row }">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
              :style="{ background: row.avatarColor }">
              {{ row.initials }}
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="text-sm font-semibold text-white">{{ row.name }}</span>
              <span class="text-[11px] text-[var(--color-muted)]">{{ row.email }}</span>
            </div>
          </div>
        </template>

        <template #cell-role="{ row }">
          <RoleBadge :role="row.role" />
        </template>

        <template #cell-lastActive="{ row }">
          <span class="text-sm text-[var(--color-muted)]">{{ row.lastActive }}</span>
        </template>

        <template #cell-actions>
          <button class="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors duration-150 cursor-pointer">Edit</button>
        </template>
      </AppTable>
    </div>

    <div v-else-if="activeTab === 'integrations'" class="mt-6">
      <p class="text-[var(--color-muted)] text-sm">Integrations settings coming soon.</p>
    </div>

    <div v-else-if="activeTab === 'organization'" class="mt-6">
      <p class="text-[var(--color-muted)] text-sm">Organization settings coming soon.</p>
    </div>
  </div>
</template>

<style scoped>
.btn { display: inline-flex; align-items: center; gap: 7px; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1px solid transparent; transition: opacity 0.15s, background 0.15s; white-space: nowrap; line-height: 1; }
.btn:hover { opacity: 0.85; }
.btn__icon { width: 14px; height: 14px; flex-shrink: 0; }
.btn--primary { background: var(--color-primary, #2468ff); color: #ffffff; border-color: var(--color-primary, #2468ff); }
</style>
