<template>
  <div class="flex items-center gap-3">

    <!-- Search -->
    <div class="relative flex-1 max-w-sm">
      <UIcon
        name="i-lucide-search"
        class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-muted)] pointer-events-none"
      />
      <input
        v-model="search"
        type="text"
        :placeholder="placeholder"
        class="w-full pl-9 pr-4 py-2 bg-[var(--color-card)] border border-[var(--color-border)] rounded-lg text-sm text-white placeholder:text-[var(--color-muted)] outline-none focus:border-[var(--color-primary)] transition-colors duration-150"
        @input="$emit('search', search)"
      />
    </div>

    <!-- Filter button -->
    <button
      class="flex items-center gap-2 px-3 py-2 bg-[var(--color-card)] border border-[var(--color-border)] rounded-lg text-sm text-[var(--color-muted)] hover:text-white hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-primary)]/5 transition-all duration-150 cursor-pointer whitespace-nowrap"
      @click="$emit('filter')"
    >
      <UIcon name="i-lucide-sliders-horizontal" class="w-4 h-4" />
      Filter
    </button>

  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  placeholder: { type: String, default: 'Search...' },
})

defineEmits(['search', 'filter'])

const search = ref('')
</script>
