<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: false })

const auth = useAuthStore()

const username = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const error = ref('')

async function handleSubmit() {
  error.value = ''
  try {
    await auth.signup(username.value, email.value, password.value, passwordConfirm.value)
    navigateTo('/')
  } catch (err: any) {
    error.value = err?.data?.message || 'Signup failed'
  }
}
</script>

<template>
  <NuxtLayout name="on-boarding">
    <template #body>
      <div class="flex-1 flex flex-col md:flex-row w-full h-[92.7vh]">
        <div class="flex-1 p-8 md:p-16 flex flex-col justify-center border-r border-[var(--color-border)]">
          <div class="max-w-lg mx-auto w-full">
            <div
              class="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-xs text-[var(--color-primary)] font-medium">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]"></span>
              New Agent Release v2.4
            </div>

            <h1 class="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Secure Speed <br>
              <span class="bg-gradient-to-r from-[#1F62F6] to-[#62B8FF] text-transparent bg-clip-text">at Scale.</span>
            </h1>

            <p class="text-[var(--color-muted)] mb-12 text-sm leading-relaxed max-w-md">
              Stop choosing between velocity and vulnerability.<br>
              Automate security within your CI/CD pipelines without slowing down development.
            </p>

            <div class="space-y-8">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-10 h-10 rounded-md border border-[var(--color-border)] flex items-center justify-center bg-[#131929]">
                  <i class="pi pi-bolt text-lg text-white"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-sm mb-1 text-white">Faster CI/CD</h3>
                  <p class="text-[13px] text-[var(--color-muted)]">Eliminate security delays in your release cycle with zero-config scanning.</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-10 h-10 rounded-md border border-[var(--color-border)] flex items-center justify-center bg-[#131929]">
                  <i class="pi pi-verified text-lg text-white"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-sm mb-1 text-white">Reduced Manual Work</h3>
                  <p class="text-[13px] text-[var(--color-muted)]">Reduce manual triage by 80% with automated remediation and suggested fixes.</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-10 h-10 rounded-md border border-[var(--color-border)] flex items-center justify-center bg-[#131929]">
                  <i class="pi pi-th-large text-lg text-white"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-sm mb-1 text-white">Unified Dashboard</h3>
                  <p class="text-[13px] text-[var(--color-muted)]">Bridge the gap between DevOps and Security teams with a single source of truth.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-1 p-8 md:p-16 flex items-center justify-center">
          <div class="w-full max-w-[400px] bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl py-10 px-8 relative"
            style="box-shadow: 0 4px 40px rgba(0,0,0,0.5);">
            <div class="text-center mb-8">
              <h2 class="text-xl font-bold mb-2">Create your free account</h2>
              <p class="text-[13px] text-[var(--color-muted)]">Join 10,000+ developers securing their pipelines.</p>
            </div>

            <div v-if="error" class="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-md text-sm text-red-400">
              {{ error }}
            </div>

            <form class="space-y-4" @submit.prevent="handleSubmit">
              <div>
                <label class="block text-[11px] font-medium text-[var(--color-muted)] mb-2 uppercase tracking-wide">Username</label>
                <input v-model="username" type="text" placeholder="johndoe" required
                  class="w-full bg-[#060B19] border border-[var(--color-border)] rounded-md px-3 py-2.5 text-sm text-white placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-[var(--color-muted)] mb-2 uppercase tracking-wide">Work Email</label>
                <input v-model="email" type="email" placeholder="name@company.com" required
                  class="w-full bg-[#060B19] border border-[var(--color-border)] rounded-md px-3 py-2.5 text-sm text-white placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-[var(--color-muted)] mb-2 uppercase tracking-wide">Password</label>
                <input v-model="password" type="password" placeholder="••••••••" required
                  class="w-full bg-[#060B19] border border-[var(--color-border)] rounded-md px-3 py-2.5 text-sm text-white placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors">
              </div>
              <div>
                <label class="block text-[11px] font-medium text-[var(--color-muted)] mb-2 uppercase tracking-wide">Confirm Password</label>
                <input v-model="passwordConfirm" type="password" placeholder="••••••••" required
                  class="w-full bg-[#060B19] border border-[var(--color-border)] rounded-md px-3 py-2.5 text-sm text-white placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors">
              </div>

              <button type="submit" :disabled="auth.isLoading"
                class="w-full bg-[var(--color-primary)] hover:opacity-90 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-md transition-all flex items-center justify-center gap-2"
                style="box-shadow: var(--shadow-glow);">
                <template v-if="auth.isLoading">
                  <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Creating Account...
                </template>
                <template v-else>
                  Get Started
                  <i class="pi pi-arrow-right text-[10px]"></i>
                </template>
              </button>
            </form>

            <div class="flex items-center my-6 gap-3">
              <div class="flex-1 h-px bg-[var(--color-border)]"></div>
              <span class="text-[11px] text-[var(--color-muted)] font-medium uppercase tracking-wider">Or continue with</span>
              <div class="flex-1 h-px bg-[var(--color-border)]"></div>
            </div>

            <div class="space-y-3">
              <button type="button"
                class="w-full bg-transparent hover:bg-white/5 border border-[var(--color-border)] text-[#E5E7EB] text-sm font-medium py-2.5 rounded-md transition-colors flex items-center justify-center gap-3">
                <svg class="w-[18px]! h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 5.48 2h.27a.42.42 0 0 1 .4.28l2.45 7.51h6.8l2.45-7.51A.42.42 0 0 1 18.25 2h.27a.42.42 0 0 1 .4.28l2.44 7.51 1.22 3.78a.84.84 0 0 1-.3.94Z" />
                </svg>
                Sign up with GitLab
              </button>
              <button type="button"
                class="w-full bg-transparent hover:bg-white/5 border border-[var(--color-border)] text-[#E5E7EB] text-sm font-medium py-2.5 rounded-md transition-colors flex items-center justify-center gap-3">
                <i class="pi pi-github text-[18px]"></i>
                Sign up with GitHub
              </button>
            </div>

            <div class="pt-6">
              <p class="text-center text-[11px] text-[var(--color-muted)] max-w-[280px] mx-auto leading-relaxed">
                By Clicking "Get Started", you agree to our <a href="#" class="underline hover:text-white transition-colors">Terms</a> and <a href="#" class="underline hover:text-white transition-colors">privacy Policy</a>
              </p>
              <p class="text-center text-[13px] text-[var(--color-muted)] mt-5">
                Already have an account?
                <NuxtLink to="/auth/sign-in" class="text-[var(--color-primary)] hover:underline font-medium">Sign in</NuxtLink>
              </p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </NuxtLayout>
</template>
