<template>
  <div class="page-header">

    <!-- LEFT -->
    <div class="page-header__left">

      <!-- Breadcrumb (optional) -->
      <nav v-if="breadcrumb?.length" class="breadcrumb">
        <template v-for="(crumb, i) in breadcrumb" :key="i">
          <NuxtLink :to="crumb?.to" class="breadcrumb__link">
            {{ crumb.label }}
          </NuxtLink>
          <span v-if="i < breadcrumb.length - 1" class="breadcrumb__sep">/</span>
        </template>
      </nav>

      <!-- Title + description -->
      <h1 class="page-header__title">{{ title }}</h1>
      <p v-if="description" class="page-header__description">{{ description }}</p>

      <!-- Optional bottom slot (e.g. progress bar in Image 2) -->
      <slot name="bottom" />

      <!-- Conditional FiltersBar -->
      <FiltersBar
        v-if="showFilters"
        :placeholder="searchPlaceholder"
        @search="$emit('search', $event)"
        @filter="$emit('filter')"
      />
    </div>

    <!-- RIGHT -->
    <div v-if="primaryAction || secondaryAction || $slots.actions" class="page-header__right flex flex-col">

      <div class="flex gap-4" >

        <!-- Custom actions slot override -->
        <slot name="actions">



          <!-- Primary button -->
          <button v-if="primaryAction" class="btn btn--primary" @click="$emit('primary')">
            <UIcon v-if="primaryAction.icon" :name="`i-lucide-${primaryAction.icon}`" class="btn__icon" />
            {{ primaryAction.label }}
          </button>
          <!-- Secondary button -->
          <button v-if="secondaryAction" class="btn btn--secondary" @click="$emit('secondary')">
            <UIcon v-if="secondaryAction.icon" :name="`i-lucide-${secondaryAction.icon}`" class="btn__icon" />
            {{ secondaryAction.label }}
          </button>

        </slot>

      </div>
      <div class="flex justify-end w-full">

        <!-- Last updated (optional) -->
        <span v-if="lastUpdated" class="page-header__meta w-fit">
          Last updated: {{ lastUpdated }}
          <button class="refresh-btn" @click="$emit('refresh')" title="Refresh">
            <UIcon name="i-lucide-refresh-cw" class="refresh-icon" />
          </button>
        </span>
      </div>
    </div>


  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },

  description: { type: String, default: '' },

  /**
   * Breadcrumb trail (optional)
   * [{ label: 'Home', to: '/' }, { label: 'Overview' }]
   */
  breadcrumb: { type: Array, default: null },

  /**
   * Primary CTA button (optional)
   * { label: 'Run New Scan', icon: 'i-lucide-play' }
   */
  primaryAction: { type: Object, default: null },

  /**
   * Secondary button (optional)
   * { label: 'Open CLI', icon: 'i-lucide-terminal' }
   */
  secondaryAction: { type: Object, default: null },

  /**
   * "Last updated" text shown on the right (optional)
   * Pass a string like 'just now' or '2 min ago'
   */
  lastUpdated: { type: String, default: '' },

  /**
   * When true, renders a FiltersBar (search + filter btn) below the title.
   */
  showFilters: { type: Boolean, default: false },

  /** Placeholder text forwarded to FiltersBar */
  searchPlaceholder: { type: String, default: 'Search...' },
})

defineEmits(['primary', 'secondary', 'refresh', 'search', 'filter'])
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  background: var(--color-background, #060b19);
  min-height: 72px;
  flex-wrap: wrap;
}

/* ── LEFT ── */
.page-header__left {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.breadcrumb__link {
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
  text-decoration: none;
  transition: color 0.15s;
}

.breadcrumb__link:last-child {
  color: white;
}

.breadcrumb__link:hover {
  color: #ffffff;
}

.breadcrumb__sep {
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
  opacity: 0.5;
}

.breadcrumb__current {
  font-size: 12px;
  color: #ffffff;
  font-weight: 500;
}

/* Title */
.page-header__title {
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  line-height: 1.2;
  white-space: nowrap;
}

/* Description */
.page-header__description {
  font-size: 13px;
  color: var(--color-muted, #a9b2bf);
  margin: 0;
  line-height: 1.5;
}

/* ── RIGHT ── */
.page-header__right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

/* Last updated meta */
.page-header__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
  white-space: nowrap;
}

.refresh-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
  color: var(--color-muted, #a9b2bf);
  transition: color 0.15s;
}

.refresh-btn:hover {
  color: #ffffff;
}

.refresh-icon {
  width: 13px;
  height: 13px;
}

/* ── Buttons ── */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid transparent;
  transition: opacity 0.15s, background 0.15s;
  white-space: nowrap;
  line-height: 1;
}

.btn:hover {
  opacity: 0.85;
}

.btn:active {
  opacity: 0.7;
  transform: scale(0.98);
}

.btn__icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.btn--primary {
  background: var(--color-primary, #2468ff);
  color: #ffffff;
  border-color: var(--color-primary, #2468ff);
}

.btn--secondary {
  background: transparent;
  color: var(--color-muted, #a9b2bf);
  border-color: var(--color-border, #26282b);
}

.btn--secondary:hover {
  color: #ffffff;
  background: #1a1d27;
}
</style>
