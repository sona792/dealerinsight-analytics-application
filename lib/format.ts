import type { KpiMetric } from '@/lib/types'

const numberFmt = new Intl.NumberFormat('en-US')
const currencyFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })
const dateFmt = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
const dateTimeFmt = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
})

export const formatNumber = (n: number) => numberFmt.format(n)
export const formatCurrency = (n: number) => currencyFmt.format(n)
export const formatPercent = (n: number, digits = 1) => `${(n * 100).toFixed(digits)}%`
export const formatSignedPct = (n: number, digits = 1) => `${n > 0 ? '+' : ''}${n.toFixed(digits)}%`
export const formatDate = (iso: string) => dateFmt.format(new Date(iso))
export const formatDateTime = (iso: string) => `${dateTimeFmt.format(new Date(iso))} UTC`

export function formatPValue(p: number) {
  return p < 0.001 ? '< 0.001' : p.toFixed(3)
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`
}

export function formatKpi(metric: Pick<KpiMetric, 'value' | 'format'>) {
  switch (metric.format) {
    case 'currency':
      return formatCurrency(metric.value)
    case 'percent':
      return formatPercent(metric.value)
    default:
      return formatNumber(metric.value)
  }
}
