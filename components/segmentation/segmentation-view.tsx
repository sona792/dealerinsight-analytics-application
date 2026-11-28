'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { DemoNotice } from '@/components/shared/demo-notice'
import { ErrorState, LoadingState } from '@/components/shared/states'
import { ForestPlot } from '@/components/charts/forest-plot'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { StatusBadge } from '@/components/shared/status-badge'
import { useSegmentation } from '@/hooks/use-analytics'
import { formatNumber, formatPValue, formatSignedPct } from '@/lib/format'
import type { SegmentDimension } from '@/lib/types'
import { cn } from '@/lib/utils'

const DIMENSIONS: { id: SegmentDimension; label: string }[] = [
  { id: 'dealership', label: 'Dealership' },
  { id: 'region', label: 'Region' },
  { id: 'vehicle-category', label: 'Vehicle category' },
  { id: 'customer-group', label: 'Customer group' },
]

export function SegmentationView() {
  const [dimension, setDimension] = useState<SegmentDimension>('region')
  const { data, error, isLoading, mutate } = useSegmentation(dimension)
  const r = data?.data
  const demo = data?.source === 'demo'
  const label = DIMENSIONS.find((d) => d.id === dimension)!.label

  return (
    <>
      <PageHeader
        title="Segmentation"
        description={`Heterogeneous treatment effects${r ? ` for ${r.experimentName}` : ''}. Intervals crossing zero are shown in grey.`}
      />

      <div role="tablist" aria-label="Segment dimension" className="mb-6 inline-flex flex-wrap gap-1 rounded-lg border bg-card p-1">
        {DIMENSIONS.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={d.id === dimension}
            onClick={() => setDimension(d.id)}
            className={cn(
              'h-8 rounded-md px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none',
              d.id === dimension ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {d.label}
          </button>
        ))}
      </div>

      {demo && <DemoNotice className="mb-6" />}

      {error ? (
        <ErrorState error={error} onRetry={() => mutate()} />
      ) : (
        <div role="tabpanel" aria-label={label} className="grid gap-6 xl:grid-cols-5">
          <SectionCard
            title={`Effect by ${label.toLowerCase()}`}
            description={r ? `Overall effect ${formatSignedPct(r.overallEffectPct)}` : undefined}
            className="xl:col-span-3"
            demo={demo}
          >
            {isLoading || !r ? <LoadingState rows={6} /> : <ForestPlot segments={r.segments} overall={r.overallEffectPct} />}
          </SectionCard>
          <SectionCard title="Segment detail" className="xl:col-span-2">
            {isLoading || !r ? (
              <LoadingState rows={6} />
            ) : (
              <div className="-mx-5 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="pl-5">{label}</TableHead>
                      <TableHead className="text-right">n</TableHead>
                      <TableHead className="text-right">p-value</TableHead>
                      <TableHead className="pr-5" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {r.segments.map((s) => {
                      const sig = s.pValue < 0.05
                      return (
                        <TableRow key={s.segment}>
                          <TableCell className="max-w-40 truncate pl-5" title={s.segment}>
                            {s.segment}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs tabular-nums">{formatNumber(s.n)}</TableCell>
                          <TableCell className="text-right font-mono text-xs tabular-nums">{formatPValue(s.pValue)}</TableCell>
                          <TableCell className="pr-5">
                            <StatusBadge tone={sig ? 'success' : 'neutral'}>{sig ? 'Sig.' : 'n.s.'}</StatusBadge>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </SectionCard>
        </div>
      )}
    </>
  )
}
