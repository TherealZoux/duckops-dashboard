import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

interface Report {
  uuid: string
  workspace_id: string
  generated_by?: string
  scheduled_report_id?: string
  title: string
  type: string
  status: string
  period?: string
  snapshot?: Record<string, any>
  generated_at?: string
}

interface ScheduledReport {
  uuid: string
  workspace_id: string
  title: string
  report_type: string
  frequency: string
  time: string
  delivery: string
  is_active: boolean
  next_run_at?: string
  last_run_at?: string
}

export const useReportStore = defineStore('reports', {
  state: () => ({
    list: [] as Report[],
    current: null as Report | null,
    scheduledReports: [] as ScheduledReport[],
    isLoading: false,
  }),

  actions: {
    async fetchAll(params?: Record<string, any>) {
      this.isLoading = true
      try {
        const res: any = await api.get('/reports', params)
        this.list = res.data.reports
      } finally {
        this.isLoading = false
      }
    },

    async fetchOne(uuid: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/reports/${uuid}`)
        this.current = res.data.report
      } finally {
        this.isLoading = false
      }
    },

    async create(data: Partial<Report>) {
      const res: any = await api.post('/reports', data)
      this.list.unshift(res.data.report)
      return res.data.report
    },

    async update(uuid: string, data: Partial<Report>) {
      const res: any = await api.patch(`/reports/${uuid}`, data)
      const idx = this.list.findIndex((r) => r.uuid === uuid)
      if (idx !== -1) this.list[idx] = res.data.report
      if (this.current?.uuid === uuid) this.current = res.data.report
      return res.data.report
    },

    async deleteReport(uuid: string) {
      await api.delete(`/reports/${uuid}`)
      this.list = this.list.filter((r) => r.uuid !== uuid)
      if (this.current?.uuid === uuid) this.current = null
    },

    async fetchScheduledReports(workspaceId?: string) {
      this.isLoading = true
      try {
        const params = workspaceId ? { workspace_id: workspaceId } : undefined
        const res: any = await api.get('/scheduled-reports', params)
        this.scheduledReports = res.data.scheduledReports
      } finally {
        this.isLoading = false
      }
    },
  },
})
