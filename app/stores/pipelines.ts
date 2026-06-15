import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

export interface Pipeline {
  uuid: string
  workspace_id?: string
  project_id?: string
  actor_id?: string
  repository_name?: string
  branch_name?: string
  branch_ref?: string
  status: string
  vuln_status?: string
  vuln_critical?: number
  vuln_high?: number
  commit_hash?: string
  commit_author?: string
  commit_message?: string
  duration_seconds?: number
  trigger_type?: string
  ai_optimized: boolean
  time_saved_seconds?: number
  created_at?: string
  actor?: { uuid: string; username: string; email: string }
  workspace?: { uuid: string; name: string }
  project?: { uuid: string; name: string }
}

export interface PipelineStage {
  uuid: string
  pipeline_id: string
  name: string
  status: string
  stage_order: number
  started_at?: string
  completed_at?: string
  duration_seconds?: number
  logs?: string
}

export interface PipelineVulnerability {
  uuid: string
  pipeline_id: string
  critical_count: number
  high_count: number
  medium_count: number
  low_count: number
}

export interface PipelineAiInsight {
  uuid: string
  pipeline_id: string
  insight_text: string
  category: string
  created_at?: string
}

interface PipelineStats {
  total: number
  by_status: { status: string; count: number }[]
  by_vuln_status: { vuln_status: string; count: number }[]
}

export const usePipelineStore = defineStore('pipelines', {
  state: () => ({
    list: [] as Pipeline[],
    stats: null as PipelineStats | null,
    current: null as Pipeline | null,
    stages: [] as PipelineStage[],
    vulnerabilities: null as PipelineVulnerability | null,
    aiInsights: [] as PipelineAiInsight[],
    isLoading: false,
  }),
  actions: {
    async fetchAll() {
      this.isLoading = true
      try {
        const res: any = await api.get('/pipelines')
        this.list = res.data.pipelines
      } finally {
        this.isLoading = false
      }
    },

    async fetchStats() {
      this.isLoading = true
      try {
        const res: any = await api.get('/pipelines/stats')
        this.stats = res.data.stats
      } finally {
        this.isLoading = false
      }
    },

    async fetchOne(uuid: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/pipelines/${uuid}`)
        this.current = res.data.pipeline
      } finally {
        this.isLoading = false
      }
    },

    async fetchStages(pipelineId: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/pipelines/${pipelineId}/stages`)
        this.stages = res.data.stages
      } finally {
        this.isLoading = false
      }
    },

    async fetchVulnerabilities(pipelineId: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/pipelines/${pipelineId}/vulnerabilities`)
        this.vulnerabilities = res.data.vulnerabilities
      } finally {
        this.isLoading = false
      }
    },

    async create(data: Partial<Pipeline>) {
      const res: any = await api.post('/pipelines', data)
      this.list.unshift(res.data.pipeline)
      return res.data.pipeline
    },

    async fetchAiInsights(pipelineId: string) {
      this.isLoading = true
      try {
        const res: any = await api.get(`/pipelines/${pipelineId}/ai-insights`)
        this.aiInsights = res.data.insights
      } finally {
        this.isLoading = false
      }
    },

    async update(uuid: string, data: Partial<Pipeline>) {
      const res: any = await api.patch(`/pipelines/${uuid}`, data)
      const idx = this.list.findIndex((p) => p.uuid === uuid)
      if (idx !== -1) this.list[idx] = res.data.pipeline
      if (this.current?.uuid === uuid) this.current = res.data.pipeline
      return res.data.pipeline
    },
  },
})
