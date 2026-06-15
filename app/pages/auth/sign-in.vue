<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: false })

const auth = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

async function handleSubmit() {
  error.value = ''
  try {
    await auth.login(email.value, password.value)
    navigateTo('/')
  } catch (err: any) {
    error.value = err?.data?.message || 'Login failed'
  }
}
</script>

<template>
  <NuxtLayout name="on-boarding">
    <template #body>
      <div class="flex-1 flex w-full h-full! items-center justify-center p-4 relative">
        <div
          class="w-full max-w-[420px] bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl py-10 px-8 relative"
          style="box-shadow: 0 4px 40px rgba(0,0,0,0.5);">

          <div class="text-center mb-8">
            <h2 class="text-2xl font-bold mb-3">Welcome back</h2>
            <p class="text-sm text-[var(--color-muted)]">Log in to your automation workspace securely.</p>
          </div>

          <div v-if="error" class="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-md text-sm text-red-400">
            {{ error }}
          </div>

          <form class="space-y-6" @submit.prevent="handleSubmit">
            <div>
              <label class="block text-[12px] font-medium text-[var(--color-muted)] mb-2">Email</label>
              <input v-model="email" type="email" placeholder="you@company.com" required
                class="w-full bg-[#060B19] border border-[var(--color-border)] rounded-md px-3 py-2.5 text-sm text-white placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors">
            </div>

            <div>
              <label class="block text-[12px] font-medium text-[var(--color-muted)] mb-2">Password</label>
              <input v-model="password" type="password" placeholder="••••••••" required
                class="w-full bg-[#060B19] border border-[var(--color-border)] rounded-md px-3 py-2.5 text-sm text-white placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors">
            </div>

            <button type="submit" :disabled="auth.isLoading"
              class="w-full bg-[var(--color-primary)] hover:opacity-90 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-md transition-all flex items-center justify-center gap-2"
              style="box-shadow: var(--shadow-glow);">
              <template v-if="auth.isLoading">
                <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Signing In...
              </template>
              <template v-else>
                Sign In
                <i class="pi pi-arrow-right text-[10px]"></i>
              </template>
            </button>
          </form>

          <div class="mt-8">
            <p class="text-center text-[13px] text-[var(--color-muted)]">
              Don't have an account?
              <NuxtLink to="/auth/sign-up" class="text-[var(--color-primary)] hover:underline font-medium">Sign up</NuxtLink>
            </p>
          </div>

        </div>
      </div>
    </template>
  </NuxtLayout>
</template>
