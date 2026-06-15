import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

interface Project {
  uuid: string
  workspace_id: string
  name: string
  repo_url?: string
  repo_provider?: string
  language?: string
  automation_mode?: string
  ai_auto_fix_enabled: boolean
  health_score?: number
  health_status?: string
  security_risk?: string
  coverage_percent?: number
  last_activity_at?: string
}

interface ProjectStats {
  total: number
  by_health: { status: string; count: number }[]
  by_risk: { risk: string; count: number }[]
}

export const useProjectStore = defineStore('projects', {
  state: () => ({
    list: [] as Project[],
    current: null as Project | null,
    stats: null as ProjectStats | null,
    isLoading: false,
  }),

  actions: {
    async fetchAll(workspaceId?: string) {
      this.isLoading = true
      try {
        const params = workspaceId ? { workspace_id: workspaceId } : undefined
        const res: any = await api.get('/projects', params)
        this.list = res.data.projects
      } finally {
        this.isLoading = false
      }
    },

    async fetchStats() {
      this.isLoading = true
      try {
        const res: any = await api.get('/projects/stats')
        this.stats = res.data.stats
      } finally {
        this.isLoading = false
      }
    },

    async fetchOne(uuid: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/projects/${uuid}`)
        this.current = res.data.project
      } finally {
        this.isLoading = false
      }
    },

    async create(data: Partial<Project>) {
      const res: any = await api.post('/projects', data)
      this.list.unshift(res.data.project)
      return res.data.project
    },

    async update(uuid: string, data: Partial<Project>) {
      const res: any = await api.patch(`/projects/${uuid}`, data)
      const idx = this.list.findIndex((p) => p.uuid === uuid)
      if (idx !== -1) this.list[idx] = res.data.project
      if (this.current?.uuid === uuid) this.current = res.data.project
      return res.data.project
    },
  },
})
