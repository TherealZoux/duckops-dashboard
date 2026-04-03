<template>
  <UApp>
    <div class="flex h-screen overflow-hidden">
      <aside class="w-64 border-r border-gray-200 dark:border-gray-800 p-4 ">
        <slot name="header"></slot>
        <UNavigationMenu 
          :items="items" 
          orientation="vertical"
          class="w-full flex gap-2"
        />
        <slot name="footer"></slot>
      </aside>

      <main class="w-full">
        <UContainer class=" lg:px-0 max-w-full">
          <slot />
        </UContainer>
      </main>
    </div>
     <UError
    :error="{
      statusCode: 404,
      statusMessage: 'Page not found',
      message: 'The page you are looking for does not exist.'
      }" />
  </UApp>
</template>

<script setup>
// In Nuxt UI v3, the prop is usually 'items', not 'links'
const items = [
  {
    label: 'Dashboard',
    icon: 'i-lucide-layout-dashboard',
    to: '/'
  },
  {
    label: 'Settings',
    icon: 'i-lucide-settings',
    to: '/settings'
  }
]
</script>
<style lang="">
  
</style>
