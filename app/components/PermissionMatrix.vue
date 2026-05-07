<template>
  <div class="perm-matrix">
    <!-- Header -->
    <div class="perm-matrix__header">
      <div class="perm-matrix__header-left">
        <h3 class="perm-matrix__title">Permission Matrix</h3>
        <p class="perm-matrix__subtitle">Configure feature access for each role</p>
      </div>
      <div class="perm-matrix__tabs">
        <button
          v-for="role in roles"
          :key="role"
          class="perm-matrix__tab"
          :class="{ 'perm-matrix__tab--active': activeRole === role }"
          @click="$emit('update:activeRole', role)"
        >{{ role }}</button>
      </div>
    </div>

    <!-- Table -->
    <div class="perm-matrix__table">
      <!-- Column headers -->
      <div class="perm-matrix__row perm-matrix__row--head">
        <div class="perm-matrix__cell perm-matrix__cell--feature">Feature</div>
        <div
          v-for="perm in permissions"
          :key="perm"
          class="perm-matrix__cell perm-matrix__cell--perm"
        >{{ perm }}</div>
      </div>

      <!-- Rows -->
      <div
        v-for="feature in features"
        :key="feature.key"
        class="perm-matrix__row"
      >
        <div class="perm-matrix__cell perm-matrix__cell--feature">
          <UIcon :name="feature.icon" class="w-4 h-4 text-[var(--color-muted)]" />
          <span>{{ feature.label }}</span>
        </div>
        <div
          v-for="perm in permissions"
          :key="perm"
          class="perm-matrix__cell perm-matrix__cell--perm"
        >
          <ToggleSwitch
            v-if="feature.perms[activeRole]?.[perm] !== undefined"
            :modelValue="feature.perms[activeRole][perm]"
            @update:modelValue="val => $emit('toggle', { feature: feature.key, role: activeRole, perm, value: val })"
          />
          <span v-else class="text-[var(--color-muted)]">—</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ToggleSwitch from 'primevue/toggleswitch'

defineProps({
  /** Available roles */
  roles: { type: Array, required: true },
  /** Active role tab */
  activeRole: { type: String, required: true },
  /** Permission column names */
  permissions: { type: Array, required: true },
  /**
   * Feature rows:
   * [{ key, label, icon, perms: { Developer: { View: true, Run: true }, Member: { View: true } } }]
   */
  features: { type: Array, required: true },
})

defineEmits(['update:activeRole', 'toggle'])
</script>

<style scoped>
.perm-matrix {
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
  overflow: hidden;
}

.perm-matrix__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.perm-matrix__header-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.perm-matrix__title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.perm-matrix__subtitle {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
  margin: 0;
}

.perm-matrix__tabs {
  display: flex;
  gap: 0;
}

.perm-matrix__tab {
  padding: 8px 20px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted, #a9b2bf);
  background: transparent;
  border: 1px solid var(--color-border, #26282b);
  cursor: pointer;
  transition: all 0.15s;
}

.perm-matrix__tab:first-child {
  border-radius: 8px 0 0 8px;
}

.perm-matrix__tab:last-child {
  border-radius: 0 8px 8px 0;
}

.perm-matrix__tab--active {
  background: #1a2540;
  color: #ffffff;
  border-color: var(--color-primary, #2468ff);
}

/* Table */
.perm-matrix__table {
  display: flex;
  flex-direction: column;
}

.perm-matrix__row {
  display: grid;
  grid-template-columns: 2fr repeat(4, 1fr);
  align-items: center;
  padding: 14px 24px;
  border-top: 1px solid var(--color-border, #26282b);
}

.perm-matrix__row--head {
  border-top: none;
}

.perm-matrix__cell {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
}

.perm-matrix__cell--feature {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
  color: #ffffff;
}

.perm-matrix__row--head .perm-matrix__cell--feature {
  color: var(--color-muted, #a9b2bf);
  font-weight: 400;
}

.perm-matrix__cell--perm {
  text-align: center;
  display: flex;
  justify-content: center;
}
</style>
