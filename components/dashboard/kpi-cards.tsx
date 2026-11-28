import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import type { KpiMetric } from '@/lib/types'
import { formatKpi, formatSignedPct } from '@/lib/format'
import { Sparkline } from '@/components/charts/sparkline'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function KpiCards({ kpis }: { kpis: KpiMetric[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {kpis.map((kpi) => {
        const flat = kpi.changePct === 0
        const improving = flat ? null : kpi.changePct > 0 === kpi.higherIsBetter
        const Arrow = flat ? Minus : kpi.changePct > 0 ? ArrowUpRight : ArrowDownRight
        return (
          <li key={kpi.id} className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs">
            <p className="text-xs font-medium text-muted-foreground">{kpi.label}</p>
            <div className="flex items-end justify-between gap-2">
              <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums">{formatKpi(kpi)}</p>
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums',
                  improving === null && 'bg-muted text-muted-foreground',
                  improving === true && 'bg-success/10 text-[oklch(0.42_0.1_160)]',
                  improving === false && 'bg-destructive/10 text-destructive',
                )}
              >
                <Arrow className="size-3" aria-hidden="true" />
                {flat ? 'No change' : formatSignedPct(kpi.changePct)}
                <span className="sr-only">
                  {' '}
                  vs. previous period{improving === null ? '' : improving ? ', improving' : ', worsening'}
                </span>
              </span>
            </div>
            <Sparkline
              data={kpi.sparkline}
              color={improving === false ? 'var(--destructive)' : improving ? 'var(--success)' : 'var(--chart-5)'}
            />
          </li>
        )
      })}
    </ul>
  )
}

export function KpiCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5" role="status" aria-live="polite">
      <span className="sr-only">Loading KPIs…</span>
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-[132px] rounded-xl" />
      ))}
    </div>
  )
}
