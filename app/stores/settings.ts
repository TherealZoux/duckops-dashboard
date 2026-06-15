import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

interface AdminUser {
  uuid: string
  username: string
  email: string
  display_name?: string
  avatar_url?: string
  email_verified: boolean
  created_at?: string
}

interface Role {
  uuid: string
  name: string
  definition?: string
  is_system: boolean
  permissions?: Permission[]
}

interface Permission {
  uuid: string
  name: string
  feature: string
  action: string
  description?: string
}

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    users: [] as AdminUser[],
    roles: [] as Role[],
    permissions: [] as Permission[],
    isLoading: false,
  }),

  actions: {
    async fetchUsers(page = 1, limit = 50) {
      this.isLoading = true
      try {
        const res: any = await api.get('/admin/users', { page, limit })
        this.users = res.data.users
      } finally {
        this.isLoading = false
      }
    },

    async updateUser(uuid: string, data: Partial<AdminUser>) {
      const res: any = await api.patch(`/admin/users/${uuid}`, data)
      const idx = this.users.findIndex((u) => u.uuid === uuid)
      if (idx !== -1) this.users[idx] = res.data.user
      return res.data.user
    },

    async deleteUser(uuid: string) {
      await api.delete(`/admin/users/${uuid}`)
      this.users = this.users.filter((u) => u.uuid !== uuid)
    },

    async fetchRoles() {
      this.isLoading = true
      try {
        const res: any = await api.get('/roles')
        this.roles = res.data.roles
      } finally {
        this.isLoading = false
      }
    },

    async createRole(data: { name: string; definition?: string; permissionIds?: string[] }) {
      const res: any = await api.post('/roles', data)
      this.roles.push(res.data.role)
      return res.data.role
    },

    async updateRole(uuid: string, data: Partial<Role>) {
      const res: any = await api.patch(`/roles/${uuid}`, data)
      const idx = this.roles.findIndex((r) => r.uuid === uuid)
      if (idx !== -1) this.roles[idx] = res.data.role
      return res.data.role
    },

    async deleteRole(uuid: string) {
      await api.delete(`/roles/${uuid}`)
      this.roles = this.roles.filter((r) => r.uuid !== uuid)
    },

    async fetchPermissions() {
      this.isLoading = true
      try {
        const res: any = await api.get('/permissions')
        this.permissions = res.data.permissions
      } finally {
        this.isLoading = false
      }
    },
  },
})
