<script setup>
import { ref } from 'vue'
import Select from 'primevue/select'

// ── Team Members ───────────────────────────────────────────────────
const members = ref([
  {
    name: 'Abdo Zyber',
    email: 'Abdo@example.com',
    initials: 'A',
    avatarColor: '#2468ff',
    role: 'Admin',
    projects: [],
  },
  {
    name: 'Ahmed Hosam',
    email: 'Ahmed@example.com',
    initials: 'A',
    avatarColor: '#2468ff',
    role: 'Admin',
    projects: ['backend-api'],
  },
  {
    name: 'Moaz Mohamed',
    email: 'Moaz@example.com',
    initials: 'M',
    avatarColor: '#6366f1',
    role: 'Admin',
    projects: ['frontend-web-app', 'frontend-cli-app'],
  },
  {
    name: 'Omar Abd-Al Atty',
    email: 'Omar@example.com',
    initials: 'O',
    avatarColor: '#6b7280',
    role: 'Admin',
    projects: [],
  },
])

const roleOptions = [
  { label: 'Admin', value: 'Admin' },
  { label: 'Developer', value: 'Developer' },
  { label: 'Member', value: 'Member' },
]

// ── Role Definitions ───────────────────────────────────────────────
const roleDefs = [
  {
    role: 'admin',
    description: 'Full access to all features. Can manage users, settings, and permissions.',
  },
  {
    role: 'developer',
    description: 'Can run pipelines, fix vulnerabilities, and access assigned projects only.',
  },
  {
    role: 'member',
    description: 'View-only access. Cannot run pipelines or make changes.',
  },
]

// ── Permission Matrix ──────────────────────────────────────────────
const activeRole = ref('Developer')

const matrixRoles = ['Developer', 'Member']
const matrixPermissions = ['View', 'Run', 'Edit/Fix', 'Export']

const features = ref([
  {
    key: 'pipelines',
    label: 'Pipelines',
    icon: 'i-lucide-git-branch',
    perms: {
      Developer: { View: true, Run: true, 'Edit/Fix': false, Export: undefined },
      Member: { View: true, Run: false, 'Edit/Fix': undefined, Export: undefined },
    },
  },
  {
    key: 'scanning',
    label: 'Security Scanning',
    icon: 'i-lucide-scan-line',
    perms: {
      Developer: { View: true, Run: true, 'Edit/Fix': undefined, Export: undefined },
      Member: { View: true, Run: false, 'Edit/Fix': undefined, Export: undefined },
    },
  },
  {
    key: 'vulnerabilities',
    label: 'Vulnerabilities',
    icon: 'i-lucide-triangle-alert',
    perms: {
      Developer: { View: true, Run: undefined, 'Edit/Fix': true, Export: undefined },
      Member: { View: true, Run: undefined, 'Edit/Fix': false, Export: undefined },
    },
  },
])

function onToggle({ feature, role, perm, value }) {
  const feat = features.value.find(f => f.key === feature)
  if (feat && feat.perms[role]) {
    feat.perms[role][perm] = value
  }
}
</script>

<template>
  <PageHeader
    title="Permissions Management"
    description="Configure role-based access control for your team"
    :primaryAction="{ label: 'Save Changes', icon: 'save' }"
  />

  <div class="space-y-6 mt-4">

    <!-- Info Banner -->
    <InfoBanner
      title="Role-Based Access Control"
      description="Configure what each role can access. Admins have full control Developers gave scoped access, and Members have view-only permissions."
      icon="i-lucide-info"
      accentColor="#3b82f6"
    />

    <!-- Two-column: Team Members + Role Definitions -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">

      <!-- Left: Team Members (2/3) -->
      <div class="lg:col-span-2 team-card">
        <div class="team-card__header">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-users" class="w-5 h-5 text-white" />
            <h3 class="team-card__title">Team Members</h3>
          </div>
          <button class="btn btn--primary">
            <UIcon name="i-lucide-user-plus" class="btn__icon" />
            Add User
          </button>
        </div>

        <div class="team-card__list">
          <div
            v-for="(member, i) in members"
            :key="i"
            class="team-card__row"
          >
            <!-- Avatar + Name -->
            <div class="flex items-center gap-3 min-w-0 flex-1">
              <div
                class="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                :style="{ background: member.avatarColor }"
              >{{ member.initials }}</div>
              <div class="flex flex-col gap-0.5 min-w-0">
                <span class="text-sm font-semibold text-white truncate">{{ member.name }}</span>
                <span class="text-[11px] text-[var(--color-muted)] truncate">{{ member.email }}</span>
              </div>
            </div>

            <!-- Project tags + Role selector -->
            <div class="flex items-center gap-2 flex-wrap justify-end">
              <span
                v-for="proj in member.projects"
                :key="proj"
                class="project-tag"
              >{{ proj }}</span>
              <Select
                v-model="member.role"
                :options="roleOptions"
                optionLabel="label"
                optionValue="value"
                class="role-select"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Role Definitions (1/3) -->
      <div class="role-defs">
        <h3 class="role-defs__title">Role Definitions</h3>
        <div class="role-defs__list">
          <RoleDefinitionCard
            v-for="def in roleDefs"
            :key="def.role"
            :role="def.role"
            :description="def.description"
          />
        </div>
      </div>
    </div>

    <!-- Permission Matrix -->
    <PermissionMatrix
      :roles="matrixRoles"
      v-model:activeRole="activeRole"
      :permissions="matrixPermissions"
      :features="features"
      @toggle="onToggle"
    />
  </div>
</template>

<style scoped>
/* Team card */
.team-card {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
  overflow: hidden;
}

.team-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
}

.team-card__title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.team-card__list {
  display: flex;
  flex-direction: column;
}

.team-card__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  border-top: 1px solid var(--color-border, #26282b);
  gap: 16px;
}

/* Project tags */
.project-tag {
  padding: 3px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 500;
  color: var(--color-muted, #a9b2bf);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--color-border, #26282b);
  white-space: nowrap;
}

/* Role defs */
.role-defs {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
  padding: 20px;
}

.role-defs__title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 16px;
}

.role-defs__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Buttons */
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
.btn:hover { opacity: 0.85; }
.btn__icon { width: 14px; height: 14px; flex-shrink: 0; }
.btn--primary {
  background: var(--color-primary, #2468ff);
  color: #ffffff;
  border-color: var(--color-primary, #2468ff);
}

/* PrimeVue Select override */
:deep(.p-select) {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 13px;
  color: #ffffff;
  min-width: 110px;
  cursor: pointer;
}

:deep(.p-select:hover) {
  border-color: var(--color-primary);
}

:deep(.p-select-label) {
  color: #ffffff;
  font-size: 13px;
  padding: 0;
}

:deep(.p-select-dropdown) {
  color: var(--color-muted);
}

:deep(.p-select-overlay) {
  background: #0e1321;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

:deep(.p-select-option) {
  font-size: 13px;
  color: var(--color-muted);
  padding: 8px 14px;
}

:deep(.p-select-option:hover),
:deep(.p-select-option.p-select-option-selected) {
  background: #1a2540;
  color: #ffffff;
}
</style>