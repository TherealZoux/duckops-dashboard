<template>
  <div class="card w-full  bg-background">
    <Breadcrumb :model="items">
      <template #separator>
        <span class="text-xs pi pi-chevron-right text-muted mx-1" />
      </template>

      <template #item="{ item, props }">
        <a 
          v-ripple 
          class="flex items-center gap-2 px-1 text-sm no-underline hover:text-primary transition-colors duration-200" 
          v-bind="props.action"
        >
          <template v-if="item.label === 'Get Started'">
            <div class="flex items-center justify-center w-5 h-5 rounded-full border border-muted bg-transparent">
              <span class="text-xs text-muted">?</span>
            </div>
          </template>
          
          <span class="font-medium " :class=item.class>
            {{ item.label }}
          </span>
        </a>
      </template>
    </Breadcrumb>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Breadcrumb from 'primevue/breadcrumb';

const props = defineProps({
  items: Array
});


</script>

<style scoped>
/* Scoped global-style override for PrimeVue defaults */
/* This is often cleaner than deeply nested PT configs for consistent component behavior */

/* Turn off default background/borders for the main container */
:deep(.p-breadcrumb) {
    background: transparent;
    border: none;
    padding: 0;
}

/* Ensure default icon/item padding is removed */
:deep(.p-breadcrumb-list) {
    padding: 0;
}
</style>
