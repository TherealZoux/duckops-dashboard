<template>
  <NuxtLayout name="on-boarding">
  <template #body>
    <section class="flex-1 flex items-center justify-center p-8 md:p-16 border-r border-gray-800">
      <div class="max-w-lg w-full space-y-8">
        
        <UBadge 
          variant="outline" 
          color="secondary" 
          class="rounded-full px-3 py-1 border-blue-500/30"
        >
          <span class="flex items-center gap-2 font-bold">
            <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse border-2 border-gray-800 p-1" />
            New Agent Release v2.4
          </span>
        </UBadge>

        <div class="space-y-2">
          <h1 class="text-6xl font-bold tracking-tight text-white">
            Secure Speed <br />
            <span class="text-blue-500">at Scale.</span>
          </h1>
          <p class="text-gray-400 text-lg leading-relaxed max-w-md">
            Stop choosing between velocity and vulnerability.
            Automate security within your CI/CD pipelines without slowing down development.
          </p>
        </div>

        <div class="space-y-6 pt-4">
          
          <div class="flex gap-4" v-for="feature in features">
            <div class="flex-none">
              <UBadge
                :icon="feature.icon"
                size="xl"
                color="gray"
                class="bg-gray-800/50 text-white p-3 !opacity-100 border-gray-800 border-1"
              />
            </div>
            <div>
              <h3 class="font-bold text-white mb-1">{{feature.title}}</h3>
              <p class="text-gray-500 text-sm">{{feature.body}}</p>
            </div>
          </div>



       

        </div>
      </div>
    </section>

    <section class="flex-1 flex items-center justify-center p-8 bg-background">
         <Signup />
    </section>
  </template>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const features = [
  {
    icon: 'i-heroicons-bolt',
    title: 'Faster CI/CD',
    body: 'Eliminate security delays in your release cycle with zero-config scanning.'
  },
  {
    icon: 'i-heroicons-hand-raised',
    title: 'Reduced Manual Work',
    body: 'Reduce manual triage by 80% with automated remediation and suggested fixes.'
  },
  {
    icon: 'i-heroicons-squares-2x2',
    title: 'Unified Dashboard',
    body: 'Bridge the gap between DevOps and Security teams with a single source of truth.'
  }
]
</script>
