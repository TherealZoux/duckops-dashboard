<script setup>
definePageMeta({
  layout: false
})
</script>


<template>
  <NuxtLayout name="on-boarding">
    <template #body>
      <!-- Main Container wrapper -->
      <div class="flex-1 flex w-full h-full! items-center justify-center p-4 relative">

        <div
          class="w-full max-w-[420px] bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl py-10 px-8 relative"
          style="box-shadow: 0 4px 40px rgba(0,0,0,0.5);">

          <div class="text-center mb-8">
            <h2 class="text-2xl font-bold mb-3">Welcome back</h2>
            <p class="text-sm text-[var(--color-muted)]">Log in to your automation workspace securely.</p>
          </div>

          <form class="space-y-6" @submit.prevent>
            <div>
              <label class="block text-[12px] font-medium text-[var(--color-muted)] mb-2">Workspace URL</label>

              <div
                class="flex items-center overflow-hidden border border-[var(--color-border)] rounded-md focus-within:border-[var(--color-primary)] transition-colors bg-[#060B19]">
                <div class="pl-4 pr-2 text-[var(--color-muted)]">
                  <i class="pi pi-building text-sm"></i>
                </div>
                <input type="text" placeholder="your-company"
                  class="flex-1 bg-transparent py-2.5 text-sm text-white placeholder-[var(--color-muted)] focus:outline-none w-full">
                <div
                  class="px-4 py-2.5 text-[13px] text-[var(--color-muted)] bg-[#060B19] font-medium border-l border-[var(--color-border)]">
                  .devsecops.io
                </div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <button type="button"
                class="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 border border-[var(--color-border)] text-[#E5E7EB] text-sm font-medium py-2.5 rounded-md transition-colors">
                <i class="pi pi-github text-[16px]"></i> GitHub
              </button>
              <button type="button"
                class="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 border border-[var(--color-border)] text-[#E5E7EB] text-sm font-medium py-2.5 rounded-md transition-colors">
                <svg class="w-4 h-4 text-[#FC6D26]" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 5.48 2h.27a.42.42 0 0 1 .4.28l2.45 7.51h6.8l2.45-7.51A.42.42 0 0 1 18.25 2h.27a.42.42 0 0 1 .4.28l2.44 7.51 1.22 3.78a.84.84 0 0 1-.3.94Z" />
                </svg>
                GitLab
              </button>
            </div>

            <div class="pt-2">
              <button type="submit"
                class="w-full bg-[var(--color-primary)] hover:opacity-90 text-white text-sm font-medium py-2.5 rounded-md transition-all flex items-center justify-center gap-2"
                style="box-shadow: var(--shadow-glow);">
                Sign In
                <i class="pi pi-arrow-right text-[10px]"></i>
              </button>
            </div>
          </form>

          <div class="mt-8">
            <p class="text-center text-[13px] text-[var(--color-muted)]">
              Don't have an account?
              <NuxtLink to="/sign-up" class="text-[var(--color-primary)] hover:underline font-medium">Sign up</NuxtLink>
            </p>
          </div>

        </div>
      </div>
    </template>
  </NuxtLayout>
</template>
