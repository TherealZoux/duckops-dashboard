<template>
  <div class="flex flex-col bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="w-full border-collapse">

        <!-- Head -->
        <thead>
          <tr class="border-b border-[var(--color-border)]">
            <th
              v-for="col in columns"
              :key="col.key"
              class="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]"
              :class="col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : ''"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody>
          <tr
            v-for="(row, i) in rows"
            :key="i"
            class="border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02] transition-colors duration-150"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              class="px-5 py-4 text-sm"
              :class="col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : ''"
            >
              <!-- Custom cell slot: #cell-{key}="{ row }" -->
              <slot :name="`cell-${col.key}`" :row="row">
                <span class="text-[var(--color-muted)]">{{ row[col.key] ?? '—' }}</span>
              </slot>
            </td>
          </tr>

          <!-- Empty state -->
          <tr v-if="!rows.length">
            <td :colspan="columns.length" class="px-5 py-12 text-center text-sm text-[var(--color-muted)]">
              <UIcon name="i-lucide-inbox" class="w-6 h-6 mx-auto mb-2 opacity-40" />
              <p class="m-0">No results found</p>
            </td>
          </tr>
        </tbody>

      </table>
    </div>

    <!-- Pagination -->
    <div
      v-if="total > 0"
      class="flex items-center justify-between px-5 py-3 border-t border-[var(--color-border)]"
    >
      <span class="text-xs text-[var(--color-muted)]">
        Showing {{ from }}–{{ to }} of {{ total }} {{ itemLabel }}
      </span>
      <div class="flex items-center gap-2">
        <button
          class="px-4 py-1.5 text-xs font-medium rounded-lg border border-[var(--color-border)] text-[var(--color-muted)] hover:text-white hover:border-[var(--color-primary)]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 cursor-pointer"
          :disabled="currentPage <= 1"
          @click="$emit('update:currentPage', currentPage - 1)"
        >Previous</button>
        <button
          class="px-4 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-primary)] text-white border border-[var(--color-primary)] hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 cursor-pointer"
          :disabled="currentPage >= totalPages"
          @click="$emit('update:currentPage', currentPage + 1)"
        >Next</button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /**
   * Column definitions
   * [{ key: 'name', label: 'Name', align?: 'left'|'center'|'right' }]
   */
  columns: { type: Array, required: true },

  /** Row data array */
  rows: { type: Array, default: () => [] },

  /** Pagination */
  currentPage: { type: Number, default: 1 },
  perPage:     { type: Number, default: 10 },
  total:       { type: Number, default: 0 },
  itemLabel:   { type: String, default: 'items' },
})

defineEmits(['update:currentPage'])

const totalPages = computed(() => Math.ceil(props.total / props.perPage))
const from       = computed(() => (props.currentPage - 1) * props.perPage + 1)
const to         = computed(() => Math.min(props.currentPage * props.perPage, props.total))
</script>
