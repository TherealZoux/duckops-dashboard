<template>
 
    <div class="log-viewer">
    <!-- Tab bar -->
    <div class="log-viewer__tabs">
      <div class="log-viewer__tab-list">
        <button
          v-for="tab in tabs"
          :key="tab"
          class="log-viewer__tab"
          :class="{ 'log-viewer__tab--active': activeTab === tab }"
          @click="activeTab = tab"
        >
          {{ tab }}
        </button>
      </div>
      <button class="log-viewer__copy" title="Copy to clipboard" @click="copyLogs">
        <UIcon name="i-lucide-copy" class="w-4 h-4" />
      </button>
    </div>

    <!-- Log output -->
    <div class="log-viewer__output" ref="outputEl">
      <div
        v-for="(line, i) in currentLines"
        :key="i"
        class="log-viewer__line"
      >
        <span class="log-viewer__line-num">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="log-viewer__line-text" :class="lineClass(line)">{{ line }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  /**
   * Log data keyed by tab name
   * { Build: ['line1', 'line2'], Test: [...] }
   */
  logs: { type: Object, required: true },
})

const tabs = computed(() => Object.keys(props.logs))
const activeTab = ref(tabs.value[0] || '')

const currentLines = computed(() => props.logs[activeTab.value] || [])

const outputEl = ref(null)

function lineClass(line) {
  if (line.startsWith('✓') || line.includes('successful') || line.includes('built:'))
    return 'log-viewer__line-text--success'
  if (line.startsWith('✗') || line.includes('error') || line.includes('Error'))
    return 'log-viewer__line-text--error'
  if (line.startsWith('>'))
    return 'log-viewer__line-text--command'
  return ''
}

async function copyLogs() {
  try {
    await navigator.clipboard.writeText(currentLines.value.join('\n'))
  } catch {
    // Silently fail in environments without clipboard API
  }
}
</script>

<style scoped>
.log-viewer {
  display: flex;
  flex-direction: column;
  background: var(--color-card, #0e1321);
  border: 1px solid var(--color-border, #26282b);
  border-radius: 12px;
  overflow: hidden;
}

/* Tabs */
.log-viewer__tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border, #26282b);
  padding: 0 16px;
}

.log-viewer__tab-list {
  display: flex;
  gap: 0;
}

.log-viewer__tab {
  padding: 10px 16px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-muted, #a9b2bf);
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
}

.log-viewer__tab:hover {
  color: #ffffff;
}

.log-viewer__tab--active {
  color: #ffffff;
  border-bottom-color: var(--color-primary, #2468ff);
  background: rgba(36, 104, 255, 0.05);
}

.log-viewer__copy {
  background: none;
  border: 1px solid var(--color-border, #26282b);
  border-radius: 6px;
  color: var(--color-muted, #a9b2bf);
  cursor: pointer;
  padding: 6px;
  display: flex;
  align-items: center;
  transition: all 0.15s;
}

.log-viewer__copy:hover {
  color: #ffffff;
  border-color: var(--color-primary, #2468ff);
}

/* Output */
.log-viewer__output {
  padding: 16px;
  max-height: 260px;
  overflow-y: auto;
  font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
}

.log-viewer__line {
  display: flex;
  gap: 16px;
  line-height: 1.7;
}

.log-viewer__line-num {
  font-size: 12px;
  color: #4b5563;
  user-select: none;
  flex-shrink: 0;
  min-width: 20px;
  text-align: right;
}

.log-viewer__line-text {
  font-size: 12px;
  color: var(--color-muted, #a9b2bf);
  white-space: pre-wrap;
  word-break: break-all;
}

.log-viewer__line-text--success {
  color: #22c55e;
}

.log-viewer__line-text--error {
  color: #ef4444;
}

.log-viewer__line-text--command {
  color: #60a5fa;
}

/* Custom scrollbar */
.log-viewer__output::-webkit-scrollbar {
  width: 6px;
}
.log-viewer__output::-webkit-scrollbar-track {
  background: transparent;
}
.log-viewer__output::-webkit-scrollbar-thumb {
  background: #26282b;
  border-radius: 3px;
}
</style>
