'use client'

import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { StatTile } from '@/components/shared/stat-tile'
import { DemoNotice } from '@/components/shared/demo-notice'
import { ChartSkeleton, ErrorState, LoadingState } from '@/components/shared/states'
import { ParallelTrendsChart } from '@/components/charts/parallel-trends-chart'
import { useCausalResult } from '@/hooks/use-analytics'
import { formatPValue } from '@/lib/format'
import type { AssumptionCheck, CausalResult } from '@/lib/types'
import { cn } from '@/lib/utils'

const assumptionIcon = {
  passed: { icon: CheckCircle2, className: 'text-success', label: 'Passed' },
  warning: { icon: AlertTriangle, className: 'text-warning', label: 'Warning' },
  failed: { icon: XCircle, className: 'text-destructive', label: 'Failed' },
} as const

function DidTable({ r }: { r: CausalResult }) {
  const { treatmentPre, treatmentPost, controlPre, controlPost } = r.prePost
  const cell = 'px-3 py-2.5 text-right font-mono tabular-nums'
  const d = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(2)}`
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <caption className="sr-only">Difference-in-differences 2 by 2 table</caption>
        <thead>
          <tr className="border-b text-xs text-muted-foreground">
            <th scope="col" className="px-3 py-2 text-left font-medium">
              Group
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Pre
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Post
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Δ
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <th scope="row" className="px-3 py-2.5 text-left font-medium">
              Treatment
            </th>
            <td className={cell}>{treatmentPre.toFixed(2)}</td>
            <td className={cell}>{treatmentPost.toFixed(2)}</td>
            <td className={cell}>{d(treatmentPost - treatmentPre)}</td>
          </tr>
          <tr className="border-b">
            <th scope="row" className="px-3 py-2.5 text-left font-medium">
              Control
            </th>
            <td className={cell}>{controlPre.toFixed(2)}</td>
            <td className={cell}>{controlPost.toFixed(2)}</td>
            <td className={cell}>{d(controlPost - controlPre)}</td>
          </tr>
          <tr className="bg-accent/50">
            <th scope="row" colSpan={3} className="px-3 py-2.5 text-left font-semibold">
              Difference-in-differences
            </th>
            <td className={cn(cell, 'font-semibold text-primary')}>{d(r.estimate)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function Assumptions({ items }: { items: AssumptionCheck[] }) {
  return (
    <ul className="flex flex-col divide-y">
      {items.map((a) => {
        const meta = assumptionIcon[a.status]
        const Icon = meta.icon
        return (
          <li key={a.name} className="flex gap-3 py-3 first:pt-0 last:pb-0">
            <Icon className={cn('mt-0.5 size-4 shrink-0', meta.className)} aria-label={meta.label} />
            <div className="min-w-0">
              <p className="text-sm font-medium">{a.name}</p>
              <p className="text-xs text-muted-foreground">{a.description}</p>
              <p className="mt-1 text-xs text-foreground/80">{a.detail}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function CausalView() {
  const { data, error, isLoading, mutate } = useCausalResult()
  const r = data?.data
  const demo = data?.source === 'demo'
  const level = r ? Math.round(r.confidenceLevel * 100) : 95

  return (
    <>
      <PageHeader
        title="Causal analysis"
        description={
          r
            ? `Difference-in-differences: ${r.analysisName}. Intervention from ${r.interventionPeriod}.`
            : 'Difference-in-differences estimation for policy and operational changes.'
        }
      />

      {demo && <DemoNotice className="mb-6" />}

      {error ? (
        <ErrorState error={error} onRetry={() => mutate()} />
      ) : (
        <div className="flex flex-col gap-6">
          {isLoading || !r ? (
            <LoadingState rows={2} />
          ) : (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatTile label="DiD estimate" value={`${r.estimate > 0 ? '+' : ''}${r.estimate}`} hint={r.unit} emphasis />
              <StatTile label={`${level}% confidence interval`} value={`[${r.ciLow}, ${r.ciHigh}]`} hint={r.ciHigh < 0 || r.ciLow > 0 ? 'Excludes zero' : 'Includes zero'} />
              <StatTile label="p-value" value={formatPValue(r.pValue)} />
              <StatTile
                label="Groups"
                value={`${r.treatmentRegions.length} vs ${r.controlRegions.length}`}
                hint={`${r.treatmentRegions.join(', ')} vs ${r.controlRegions.join(', ')}`}
              />
            </div>
          )}

          <SectionCard title="Parallel trends" description={r ? r.outcome : undefined} demo={demo}>
            {isLoading || !r ? <ChartSkeleton className="h-72" /> : <ParallelTrendsChart data={r.series} unit={r.unit} />}
          </SectionCard>

          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard title="Pre / post comparison" description="Group means before and after the intervention">
              {isLoading || !r ? <LoadingState rows={3} /> : <DidTable r={r} />}
            </SectionCard>
            <SectionCard title="Identification assumptions" description="Diagnostics reported by the analysis backend">
              {isLoading || !r ? <LoadingState rows={4} /> : <Assumptions items={r.assumptions} />}
            </SectionCard>
          </div>
        </div>
      )}
    </>
  )
}
