<template>
  <!-- ══════════════════════════════════════
       COMPACT — horizontal details bar item
  ══════════════════════════════════════ -->
  <div
    v-if="size === 'compact'"
    class="flex items-center gap-3 px-5 py-4 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl flex-1 min-w-0"
  >
    <UIcon
      v-if="icon"
      :name="icon"
      class="w-5 h-5 shrink-0"
      :style="{ color: iconColor }"
    />
    <div class="flex flex-col gap-0.5 min-w-0">
      <span class="text-[11px] text-[var(--color-muted)] whitespace-nowrap">{{ title }}</span>
      <span
        class="text-sm font-semibold text-white whitespace-nowrap"
        :style="valueColor ? { color: valueColor } : {}"
      >{{ value }}</span>
    </div>
  </div>

  <!-- ══════════════════════════════════════
       FULL — stat card
  ══════════════════════════════════════ -->
  <div
    v-else
    class="flex flex-col gap-3 p-4 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl min-w-0"
    :class="accent ? 'border-l-2' : ''"
    :style="accent ? { borderLeftColor: accent } : {}"
  >

    <!-- HEADER: title + optional icon -->
    <div class="flex items-start justify-between gap-2">
      <span class="text-[11px] font-medium uppercase tracking-wider text-[var(--color-muted)]">
        {{ title }}
      </span>
      <div
        v-if="icon"
        class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        :style="{ background: iconBg || 'rgba(255,255,255,0.05)' }"
      >
        <UIcon :name="icon" class="w-[17px] h-[17px]" :style="{ color: iconColor }" />
      </div>
    </div>

    <!-- BODY: value + badge -->
    <div class="flex flex-col gap-1">
      <div class="flex items-baseline gap-2 flex-wrap">
        <span
          class="text-[30px] font-bold leading-none text-white"
          :style="valueColor ? { color: valueColor } : {}"
        >{{ value }}</span>
        <span v-if="valueSuffix" class="text-xs text-[var(--color-muted)]">{{ valueSuffix }}</span>
        <span
          v-if="badge"
          class="text-[11px] font-medium px-2 py-0.5 rounded self-center"
          :style="{ background: badge.bg, color: badge.color }"
        >{{ badge.text }}</span>
      </div>
      <p v-if="subtitle" class="text-xs text-[var(--color-muted)] m-0">{{ subtitle }}</p>
    </div>

    <!-- FOOTER: trend / progress bars / text items / custom slot -->
    <div v-if="hasfooter" class="flex flex-col gap-2 mt-auto pt-1">
      <slot name="footer">

        <!-- trend arrow -->
        <template v-if="trend && !footer">
          <div
            class="flex items-center gap-1 text-xs font-medium"
            :style="{ color: trend.color || '#f97316' }"
          >
            <UIcon name="i-lucide-arrow-up-right" class="w-3.5 h-3.5" :class="trend.direction === 'down' ? 'rotate-180' : ''" />
            <span>{{ trend.text }}</span>
          </div>
        </template>

        <!-- progress bars -->
        <template v-else-if="footer?.type === 'progress'">
          <div class="flex gap-2 items-center">
            <div v-for="bar in footer.bars" :key="bar.label" class="flex flex-col gap-1 flex-1">
              <div class="h-1 rounded-full bg-white/10 overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-500"
                  :style="{ width: bar.percent + '%', background: bar.color }"
                />
              </div>
              <span class="text-[11px] font-medium" :style="{ color: bar.color }">{{ bar.label }}</span>
            </div>
          </div>
        </template>

        <!-- text items with dot / tag -->
        <template v-else-if="footer?.type === 'text'">
          <div class="flex flex-col gap-1.5">
            <div v-for="item in footer.items" :key="item.text" class="flex items-center gap-2">
              <span v-if="item.dot" class="w-1.5 h-1.5 rounded-full shrink-0" :style="{ background: item.dot }" />
              <span
                v-if="item.tag"
                class="text-[11px] font-medium px-2 py-0.5 rounded"
                :style="{ background: item.tag.bg, color: item.tag.color }"
              >{{ item.tag.text }}</span>
              <span v-if="item.text" class="text-xs text-[var(--color-muted)]">{{ item.text }}</span>
            </div>
          </div>
        </template>

      </slot>
    </div>

  </div>
</template>

<script setup>
import { computed, useSlots } from 'vue'

const props = defineProps({
  /** 'full' | 'compact' */
  size:         { type: String, default: 'full' },

  title:        { type: String, required: true },
  value:        { type: [String, Number], default: '' },
  valueSuffix:  { type: String, default: '' },
  valueColor:   { type: String, default: '' },
  subtitle:     { type: String, default: '' },

  icon:         { type: String, default: '' },
  iconColor:    { type: String, default: '#a9b2bf' },
  iconBg:       { type: String, default: '' },

  /** 'right' (default) | 'left' */
  iconPosition: { type: String, default: 'right' },

  /** Left border accent — any hex e.g. '#ef4444' */
  accent:       { type: String, default: '' },

  /** { text, bg, color } */
  badge:        { type: Object, default: null },

  /** { direction: 'up'|'down', text: '+5%', color?: '#hex' } */
  trend:        { type: Object, default: null },

  /**
   * { type: 'progress', bars: [{ label, percent, color }] }
   * { type: 'text',     items: [{ text, dot?, tag?: { text, bg, color } }] }
   */
  footer:       { type: Object, default: null },
})

const slots = useSlots()

const hasfooter = computed(() =>
  !!props.footer || !!props.trend || !!slots.footer
)
</script>
