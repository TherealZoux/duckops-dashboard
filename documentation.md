# DashboardCard

A flexible stat card component for dashboards. Supports two layouts (`full` / `compact`), accent borders, trend indicators, progress bars, badge pills, and custom slots.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `'full' \| 'compact'` | `'full'` | Card layout mode |
| `title` | `String` | — *(required)* | Label shown above the value |
| `value` | `String \| Number` | `''` | Main large number or text |
| `valueSuffix` | `String` | `''` | Small text after value e.g. `/100` |
| `valueColor` | `String` | `''` | Hex color for the value e.g. `'#ef4444'` |
| `subtitle` | `String` | `''` | Muted small text below value |
| `icon` | `String` | `''` | Nuxt UI / Lucide icon name e.g. `'i-lucide-shield'` |
| `iconColor` | `String` | `'#a9b2bf'` | Icon color |
| `iconBg` | `String` | `''` | Icon container background e.g. `'#2d1515'` |
| `accent` | `String` | `''` | Left border accent color e.g. `'#ef4444'` |
| `badge` | `Object \| null` | `null` | Pill badge next to value — see [Badge](#badge) |
| `trend` | `Object \| null` | `null` | Trend arrow in footer — see [Trend](#trend) |
| `footer` | `Object \| null` | `null` | Rich footer content — see [Footer](#footer) |

---

## Slots

| Slot | Description |
|---|---|
| `#footer` | Fully replaces the footer area. Use when built-in `footer` / `trend` props aren't enough |

---

## Prop Shapes

### Badge
Renders a colored pill next to the value.
```js
badge: {
  text: 'Auto-merged',
  bg:   '#1e3a5f',
  color: '#60a5fa',
}
```

### Trend
Renders an arrow + text in the footer.
```js
trend: {
  direction: 'up',       // 'up' | 'down'
  text: '+5 this week',
  color: '#f97316',      // optional, defaults to orange
}
```

### Footer — progress bars
```js
footer: {
  type: 'progress',
  bars: [
    { label: '6 Critical', percent: 25, color: '#ef4444' },
    { label: '8 High',     percent: 33, color: '#f97316' },
    { label: '12 Med',     percent: 50, color: '#3b82f6' },
  ]
}
```

### Footer — text items
```js
footer: {
  type: 'text',
  items: [
    { dot: '#22c55e', text: 'All systems operational' },
    { tag: { text: 'Total: 143 today', bg: '#1e2230', color: '#a9b2bf' }, text: '' },
  ]
}
```

---

## CSS Variables Required

Add these to your global stylesheet or `tailwind.css`:

```css
@theme {
  --color-background: #060b19;
  --color-card:       #0e1321;
  --color-primary:    #2468ff;
  --color-muted:      #a9b2bf;
  --color-border:     #26282b;
}
```

---

## Examples

### Stat card with accent + trend
```vue
<DashboardCard
  title="CRITICAL"
  icon="i-lucide-triangle-alert"
  icon-color="#ef4444"
  icon-bg="#2d1515"
  value="5"
  value-color="#ef4444"
  accent="#ef4444"
  :trend="{ direction: 'up', text: '+2 new', color: '#f97316' }"
/>
```

### Stat card with progress bar footer
```vue
<DashboardCard
  title="Active Vulnerabilities"
  icon="i-lucide-circle-alert"
  icon-color="#ef4444"
  icon-bg="#2d1515"
  value="24"
  :footer="{
    type: 'progress',
    bars: [
      { label: '6 Critical', percent: 25, color: '#ef4444' },
      { label: '8 High',     percent: 33, color: '#f97316' },
      { label: '12 Med',     percent: 50, color: '#3b82f6' },
    ]
  }"
/>
```

### Stat card with badge
```vue
<DashboardCard
  title="AI Fixes Today"
  icon="i-lucide-zap"
  icon-color="#f59e0b"
  icon-bg="#3d2e10"
  value="12"
  subtitle="Saved approx. 4.5 engineering hours"
  :badge="{ text: 'Auto-merged', bg: '#1e3a5f', color: '#60a5fa' }"
/>
```

### Stat card with text footer
```vue
<DashboardCard
  title="Pipelines Running"
  icon="i-lucide-zap"
  icon-color="#3b82f6"
  icon-bg="#1a2a4a"
  value="8"
  :footer="{
    type: 'text',
    items: [
      { tag: { text: 'Total: 143 today', bg: '#1e2230', color: '#a9b2bf' }, text: '' },
      { dot: '#22c55e', text: 'All systems operational' },
    ]
  }"
/>
```

### Stat card with value suffix
```vue
<DashboardCard
  title="Overall Risk Score"
  icon="i-lucide-shield"
  icon-color="#22c55e"
  icon-bg="#163d2e"
  value="85"
  value-suffix="/100"
  :trend="{ direction: 'up', text: '+5%', color: '#22c55e' }"
/>
```

### Compact — details bar
Wrap multiple compact cards in a shared border container to create a connected bar:
```vue
<div class="flex divide-x divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
  <DashboardCard size="compact" title="Duration"     icon="i-lucide-clock"    icon-color="#6366f1" value="4m 32s" />
  <DashboardCard size="compact" title="Trigger"      icon="i-lucide-play"     icon-color="#a78bfa" value="Pull Request" />
  <DashboardCard size="compact" title="Security"     icon="i-lucide-shield"   icon-color="#22c55e" value="Passed" value-color="#22c55e" />
  <DashboardCard size="compact" title="AI Optimized" icon="i-lucide-sparkles" icon-color="#f59e0b" value="Yes" />
</div>
```

### Custom footer slot
Use `#footer` to render anything custom in the footer area:
```vue
<DashboardCard title="Deploy Status" icon="i-lucide-rocket" icon-color="#6366f1" value="Live">
  <template #footer>
    <UBadge color="green" variant="soft">Healthy</UBadge>
  </template>
</DashboardCard>
```

---

## Grid Layout

Use a responsive Tailwind grid to lay out multiple cards:

```vue
<!-- 4-column dashboard row -->
<div class="grid grid-cols-4 gap-4">
  <DashboardCard ... />
  <DashboardCard ... />
  <DashboardCard ... />
  <DashboardCard ... />
</div>

<!-- 2-column row -->
<div class="grid grid-cols-2 gap-4">
  <DashboardCard ... />
  <DashboardCard ... />
</div>
```
