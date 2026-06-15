import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

interface Workspace {
  uuid: string
  name: string
  slug: string
  domain?: string
  description?: string
  logo_url?: string
  is_active: boolean
  settings?: Record<string, any>
  created_by: string
}

interface WorkspaceMember {
  user_id: string
  workspace_id: string
  is_owner: boolean
  invited_by?: string
  user?: { uuid: string; username: string; email: string }
}

export const useWorkspaceStore = defineStore('workspaces', {
  state: () => ({
    list: [] as Workspace[],
    current: null as Workspace | null,
    members: [] as WorkspaceMember[],
    isLoading: false,
  }),

  actions: {
    async fetchAll() {
      this.isLoading = true
      try {
        const res: any = await api.get('/workspaces')
        this.list = res.data.workspaces
      } finally {
        this.isLoading = false
      }
    },

    async fetchOne(uuid: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/workspaces/${uuid}`)
        this.current = res.data.workspace
      } finally {
        this.isLoading = false
      }
    },

    async create(data: Partial<Workspace>) {
      const res: any = await api.post('/workspaces', data)
      this.list.unshift(res.data.workspace)
      return res.data.workspace
    },

    async update(uuid: string, data: Partial<Workspace>) {
      const res: any = await api.patch(`/workspaces/${uuid}`, data)
      const idx = this.list.findIndex((w) => w.uuid === uuid)
      if (idx !== -1) this.list[idx] = res.data.workspace
      if (this.current?.uuid === uuid) this.current = res.data.workspace
      return res.data.workspace
    },

    async deleteWorkspace(uuid: string) {
      await api.delete(`/workspaces/${uuid}`)
      this.list = this.list.filter((w) => w.uuid !== uuid)
      if (this.current?.uuid === uuid) this.current = null
    },

    async fetchMembers(workspaceId: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/workspaces/${workspaceId}/members`)
        this.members = res.data.members
      } finally {
        this.isLoading = false
      }
    },

    async addMember(workspaceId: string, userId: string, isOwner = false) {
      const res: any = await api.post(`/workspaces/${workspaceId}/members`, { user_id: userId, is_owner: isOwner })
      this.members.push(res.data.member)
    },

    async removeMember(workspaceId: string, userId: string) {
      await api.delete(`/workspaces/${workspaceId}/members/${userId}`)
      this.members = this.members.filter((m) => m.user_id !== userId)
    },
  },
})
