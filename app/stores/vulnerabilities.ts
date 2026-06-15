import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

export interface Vulnerability {
  uuid: string
  scan_id?: string
  project_id?: string
  workspace_id?: string
  cve_id?: string
  title: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  cvss_score?: number
  epss_score?: number
  package_name?: string
  package_version?: string
  fixed_version?: string
  exploit_status?: string
  status: string
  detected_at?: string
  resolved_at?: string
  description?: string
}

interface VulnerabilityStats {
  total: number
  by_severity: { severity: string; count: number }[]
  by_status: { status: string; count: number }[]
}

interface Trend {
  uuid: string
  workspace_id: string
  date: string
  critical_count: number
  high_count: number
  medium_count: number
  low_count: number
}

export const useVulnerabilityStore = defineStore('vulnerabilities', {
  state: () => ({
    list: [] as Vulnerability[],
    stats: null as VulnerabilityStats | null,
    selected: null as Vulnerability | null,
    trends: [] as Trend[],
    isLoading: false,
  }),

  actions: {
    async fetchAll(params?: Record<string, any>) {
      this.isLoading = true
      try {
        const res: any = await api.get('/vulnerabilities', params)
        this.list = res.data.vulnerabilities
      } finally {
        this.isLoading = false
      }
    },

    async fetchStats() {
      this.isLoading = true
      try {
        const res: any = await api.get('/vulnerabilities/stats')
        this.stats = res.data.stats
      } finally {
        this.isLoading = false
      }
    },

    async fetchOne(uuid: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/vulnerabilities/${uuid}`)
        this.selected = res.data.vulnerability
      } finally {
        this.isLoading = false
      }
    },

    async updateVuln(uuid: string, data: Partial<Vulnerability>) {
      const res: any = await api.patch(`/vulnerabilities/${uuid}`, data)
      const idx = this.list.findIndex((v) => v.uuid === uuid)
      if (idx !== -1) this.list[idx] = res.data.vulnerability
      if (this.selected?.uuid === uuid) this.selected = res.data.vulnerability
      return res.data.vulnerability
    },

    async fetchTrends(params?: { workspace_id?: string; days?: number }) {
      this.isLoading = true
      try {
        const res: any = await api.get('/vulnerability-trends', params)
        this.trends = res.data.trends
      } finally {
        this.isLoading = false
      }
    },
  },
})
