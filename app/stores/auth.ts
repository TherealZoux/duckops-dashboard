import { defineStore } from 'pinia'
import { api } from '~/api/appApi'

interface User {
  uuid: string
  username: string
  email: string
  display_name?: string
  avatar_url?: string
}

interface AuthResponse {
  status: string
  token: string
  data: { user: User }
}

interface MeResponse {
  status: string
  data: { user: User }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    token: null as string | null,
    isLoading: false,
    error: null as string | null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(email: string, password: string) {
      this.isLoading = true
      this.error = null
      try {
        const res = await api.post<AuthResponse>('/users/login', { email, password })
        this.token = res.token
        this.user = res.data.user
        localStorage.setItem('token', res.token)
        localStorage.setItem('user', JSON.stringify(res.data.user))
      } catch (err: any) {
        this.error = err?.data?.message || 'Login failed'
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async signup(username: string, email: string, password: string, passwordConfirm: string) {
      this.isLoading = true
      this.error = null
      try {
        const res = await api.post<AuthResponse>('/users/signup', { username, email, password, passwordConfirm })
        this.token = res.token
        this.user = res.data.user
        localStorage.setItem('token', res.token)
        localStorage.setItem('user', JSON.stringify(res.data.user))
      } catch (err: any) {
        this.error = err?.data?.message || 'Signup failed'
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async fetchMe() {
      this.isLoading = true
      try {
        const res = await api.get<MeResponse>('/users/me')
        this.user = res.data.user
        localStorage.setItem('user', JSON.stringify(res.data.user))
      } catch {
        this.logout()
      } finally {
        this.isLoading = false
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.error = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      navigateTo('/auth/sign-in')
    },

    loadFromStorage() {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      if (token) this.token = token
      if (user) this.user = JSON.parse(user)
    },
  },
})
