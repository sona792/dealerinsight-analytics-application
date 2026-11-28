import type { BalanceCheck } from '@/lib/types'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { StatusBadge } from '@/components/shared/status-badge'
import { cn } from '@/lib/utils'

export function BalanceTable({ rows }: { rows: BalanceCheck[] }) {
  return (
    <div className="-mx-5 overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-5">Covariate</TableHead>
            <TableHead className="text-right">Treatment</TableHead>
            <TableHead className="text-right">Control</TableHead>
            <TableHead className="w-40">SMD</TableHead>
            <TableHead className="pr-5">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => {
            const width = Math.min(Math.abs(row.standardizedDiff) / 0.2, 1) * 50
            return (
              <TableRow key={row.covariate}>
                <TableCell className="pl-5 font-medium">{row.covariate}</TableCell>
                <TableCell className="text-right font-mono tabular-nums">{row.treatmentMean}</TableCell>
                <TableCell className="text-right font-mono tabular-nums">{row.controlMean}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="relative h-1.5 w-20 rounded-full bg-muted" aria-hidden="true">
                      <span className="absolute inset-y-0 left-1/2 w-px bg-foreground/40" />
                      <span
                        className={cn('absolute inset-y-0 rounded-full', row.balanced ? 'bg-primary/70' : 'bg-warning')}
                        style={
                          row.standardizedDiff >= 0
                            ? { left: '50%', width: `${width}%` }
                            : { right: '50%', width: `${width}%` }
                        }
                      />
                    </div>
                    <span className="font-mono text-xs tabular-nums">{row.standardizedDiff.toFixed(2)}</span>
                  </div>
                </TableCell>
                <TableCell className="pr-5">
                  <StatusBadge tone={row.balanced ? 'success' : 'warning'}>{row.balanced ? 'Balanced' : 'Imbalanced'}</StatusBadge>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
