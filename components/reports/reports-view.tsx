'use client'

import { useMemo, useState } from 'react'
import { Download, FileText, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { NativeSelect } from '@/components/shared/native-select'
import { DemoNotice } from '@/components/shared/demo-notice'
import { StatusBadge, type Tone } from '@/components/shared/status-badge'
import { EmptyState, ErrorState, LoadingState } from '@/components/shared/states'
import { useReports } from '@/hooks/use-analytics'
import { ANALYSIS_API_URL, IS_DEMO_MODE } from '@/lib/api/client'
import { formatDate } from '@/lib/format'
import type { ReportType } from '@/lib/types'

const TYPE_TONE: Record<ReportType, Tone> = {
  'A/B Test': 'info',
  'Causal Analysis': 'success',
  Segmentation: 'warning',
  'Dashboard Snapshot': 'neutral',
}

const TYPES: ('All' | ReportType)[] = ['All', 'A/B Test', 'Causal Analysis', 'Segmentation', 'Dashboard Snapshot']

export function ReportsView() {
  const { data, error, isLoading, mutate } = useReports()
  const [query, setQuery] = useState('')
  const [type, setType] = useState<(typeof TYPES)[number]>('All')
  const demo = data?.source === 'demo'

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (data?.data ?? []).filter(
      (r) =>
        (type === 'All' || r.type === type) &&
        (!q || r.title.toLowerCase().includes(q) || r.experiment.toLowerCase().includes(q) || r.author.toLowerCase().includes(q)),
    )
  }, [data, query, type])

  return (
    <>
      <PageHeader title="Reports" description="Generated analysis reports and exports from the analysis backend." />
      {demo && <DemoNotice className="mb-6">Downloads are disabled in demo mode. Connect the analysis API to export reports.</DemoNotice>}

      <SectionCard
        title="Report history"
        description={data ? `${rows.length} of ${data.data.length} reports` : undefined}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                aria-label="Search reports"
                placeholder="Search reports"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-8 w-52 pl-8"
              />
            </div>
            <NativeSelect aria-label="Filter by type" value={type} onChange={(e) => setType(e.target.value as typeof type)} className="h-8 w-44">
              {TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </NativeSelect>
          </div>
        }
      >
        {error ? (
          <ErrorState error={error} onRetry={() => mutate()} />
        ) : isLoading || !data ? (
          <LoadingState rows={6} />
        ) : rows.length === 0 ? (
          <EmptyState icon={FileText} title="No matching reports" description="Try a different search term or report type." />
        ) : (
          <div className="-mx-5 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-5">Report</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Format</TableHead>
                  <TableHead className="pr-5 text-right">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="max-w-md pl-5">
                      <p className="font-medium">{r.title}</p>
                      <p className="truncate text-xs text-muted-foreground" title={r.summary}>
                        {r.summary}
                      </p>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone={TYPE_TONE[r.type]}>{r.type}</StatusBadge>
                    </TableCell>
                    <TableCell className="text-sm">{r.author}</TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">{formatDate(r.createdAt)}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {r.format} · {r.sizeKb} KB
                    </TableCell>
                    <TableCell className="pr-5 text-right">
                      {IS_DEMO_MODE ? (
                        <Button variant="ghost" size="sm" disabled aria-label={`Download ${r.title}`}>
                          <Download data-icon="inline-start" />
                          Download
                        </Button>
                      ) : (
                        <a
                          href={`${ANALYSIS_API_URL}/v1/reports/${r.id}/download`}
                          className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium hover:bg-muted"
                          aria-label={`Download ${r.title}`}
                        >
                          <Download className="size-3.5" aria-hidden="true" />
                          Download
                        </a>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </SectionCard>
    </>
  )
}
