<template>
  <div class="role-def-card" :style="{ borderColor: config.border }">
    <RoleBadge :role="role" />
    <p class="role-def-card__desc">{{ description }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /** Role key: admin | developer | member */
  role: { type: String, required: true },
  /** Description text */
  description: { type: String, required: true },
})

const borderMap = {
  admin: '#1e3a5f',
  developer: '#1e3a5f',
  member: '#26282b',
}

const config = computed(() => ({
  border: borderMap[props.role] || '#26282b',
}))
</script>

<style scoped>
.role-def-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid;
  border-radius: 10px;
}

.role-def-card__desc {
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
  margin: 0;
  line-height: 1.5;
}
</style>
