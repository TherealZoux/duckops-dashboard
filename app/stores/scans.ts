import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

interface Scan {
  uuid: string
  workspace_id: string
  project_id?: string
  scan_id: string
  type: string
  environment: string
  status: string
  current_stage?: string
  security_score?: number
  started_at?: string
  completed_at?: string
}

interface ScanStats {
  total: number
  by_status: { status: string; count: number }[]
  by_type: { type: string; count: number }[]
}

export const useScanStore = defineStore('scans', {
  state: () => ({
    list: [] as Scan[],
    stats: null as ScanStats | null,
    current: null as Scan | null,
    isLoading: false,
  }),

  actions: {
    async fetchAll(params?: Record<string, any>) {
      this.isLoading = true
      try {
        const res: any = await api.get('/scans', params)
        this.list = res.data.scans
      } finally {
        this.isLoading = false
      }
    },

    async fetchStats() {
      this.isLoading = true
      try {
        const res: any = await api.get('/scans/stats')
        this.stats = res.data.stats
      } finally {
        this.isLoading = false
      }
    },

    async fetchOne(uuid: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/scans/${uuid}`)
        this.current = res.data.scan
      } finally {
        this.isLoading = false
      }
    },

    async create(data: Partial<Scan>) {
      const res: any = await api.post('/scans', data)
      this.list.unshift(res.data.scan)
      return res.data.scan
    },

    async update(uuid: string, data: Partial<Scan>) {
      const res: any = await api.patch(`/scans/${uuid}`, data)
      const idx = this.list.findIndex((s) => s.uuid === uuid)
      if (idx !== -1) this.list[idx] = res.data.scan
      if (this.current?.uuid === uuid) this.current = res.data.scan
      return res.data.scan
    },
  },
})
