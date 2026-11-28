import type { ExperimentSummary } from '@/lib/types'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ExperimentStatusBadge } from '@/components/shared/status-maps'
import { formatDate, formatPValue, formatSignedPct } from '@/lib/format'
import { cn } from '@/lib/utils'

export function RecentExperimentsTable({ experiments }: { experiments: ExperimentSummary[] }) {
  return (
    <div className="-mx-5 overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-5">Experiment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Dealers</TableHead>
            <TableHead>Period</TableHead>
            <TableHead className="text-right">Lift</TableHead>
            <TableHead className="pr-5 text-right">p-value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {experiments.map((exp) => {
            const significant = exp.pValue !== null && exp.pValue < 0.05
            return (
              <TableRow key={exp.id}>
                <TableCell className="pl-5">
                  <p className="font-medium">{exp.name}</p>
                  <p className="text-xs text-muted-foreground">{exp.primaryMetric}</p>
                </TableCell>
                <TableCell>
                  <ExperimentStatusBadge status={exp.status} />
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums">{exp.dealerships}</TableCell>
                <TableCell className="text-xs whitespace-nowrap text-muted-foreground">
                  {formatDate(exp.startDate)} – {exp.endDate ? formatDate(exp.endDate) : 'ongoing'}
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums">
                  {exp.liftPct === null ? <span className="text-muted-foreground">—</span> : formatSignedPct(exp.liftPct)}
                </TableCell>
                <TableCell className={cn('pr-5 text-right font-mono tabular-nums', significant && 'font-semibold text-primary')}>
                  {exp.pValue === null ? <span className="font-normal text-muted-foreground">—</span> : formatPValue(exp.pValue)}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
