export const chartColors = {
  treatment: 'var(--treatment)',
  control: 'var(--control)',
  grid: 'var(--border)',
  axis: 'var(--muted-foreground)',
  accent: 'var(--chart-3)',
  muted: 'var(--chart-5)',
}

export const axisProps = {
  tick: { fill: 'var(--muted-foreground)', fontSize: 12 },
  tickLine: false,
  axisLine: false,
} as const

export const tooltipProps = {
  contentStyle: {
    background: 'var(--popover)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    fontSize: 12,
    boxShadow: '0 4px 12px oklch(0 0 0 / 0.08)',
  },
  labelStyle: { color: 'var(--foreground)', fontWeight: 600, marginBottom: 4 },
  itemStyle: { color: 'var(--foreground)', padding: 0 },
  cursor: { fill: 'var(--muted)', opacity: 0.6 },
} as const
