<template>
  <span
    class="role-badge"
    :style="{ background: config.bg, color: config.color, borderColor: config.border }"
  >
    <UIcon :name="config.icon" class="role-badge__icon" />
    {{ config.label }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /** Role key */
  role: {
    type: String,
    required: true,
    validator: v => ['admin', 'developer', 'member'].includes(v),
  },
})

const roleMap = {
  admin: {
    label: 'Admin',
    icon: 'i-lucide-shield-check',
    bg: '#0f1f40',
    color: '#60a5fa',
    border: '#1e3a5f',
  },
  developer: {
    label: 'Developer',
    icon: 'i-lucide-code-2',
    bg: '#0f1f40',
    color: '#60a5fa',
    border: '#1e3a5f',
  },
  member: {
    label: 'Member',
    icon: 'i-lucide-eye',
    bg: '#1a1d27',
    color: '#a9b2bf',
    border: '#26282b',
  },
}

const config = computed(() => roleMap[props.role] || roleMap.member)
</script>

<style scoped>
.role-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid;
}

.role-badge__icon {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}
</style>
