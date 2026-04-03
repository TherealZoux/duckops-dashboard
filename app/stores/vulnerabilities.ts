// stores/vulnerabilities.ts
import { defineStore } from 'pinia'

export const useVulnerabilityStore = defineStore('vulnerabilities', {
	state: () => ({
		// البيانات اللي هتغذي الـ EChart
		weeklyTrends: {
			days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
			critical: [42, 48, 45, 32, 50, 42, 45],
			high: [38, 42, 40, 28, 42, 38, 40],
			medium: [28, 32, 35, 22, 30, 28, 30]
		},
		lastScan: '2026-03-09',
		isLoading: false
	}),

	getters: {
		// Getter بيحسب إجمالي الثغرات الحالية
		totalCurrent: (state) => {
			const lastIdx = state.weeklyTrends.critical.length - 1
			return state.weeklyTrends.critical[lastIdx] +
				state.weeklyTrends.high[lastIdx] +
				state.weeklyTrends.medium[lastIdx]
		}
	},

	actions: {
		async refreshData() {
			this.isLoading = true
			// هنا قدام هننادي الـ API بتاع DuckOps
			// await $fetch('/api/v1/stats')
			this.isLoading = false
		}
	}
})
