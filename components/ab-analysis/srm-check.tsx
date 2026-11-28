import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import type { AbTestResult } from '@/lib/types'
import { formatNumber, formatPValue } from '@/lib/format'
import { cn } from '@/lib/utils'

export function SrmCheck({ result: r }: { result: AbTestResult }) {
  const total = r.treatment.n + r.control.n
  const observed = r.treatment.n / total
  const flagged = r.srmPValue < 0.01
  const Icon = flagged ? AlertTriangle : CheckCircle2

  return (
    <div className="flex flex-col gap-4">
      <div
        className={cn(
          'flex items-start gap-3 rounded-lg border p-3',
          flagged ? 'border-destructive/30 bg-destructive/5' : 'border-success/30 bg-success/5',
        )}
      >
        <Icon className={cn('mt-0.5 size-4 shrink-0', flagged ? 'text-destructive' : 'text-success')} aria-hidden="true" />
        <div>
          <p className="text-sm font-medium">{flagged ? 'Sample ratio mismatch detected' : 'No sample ratio mismatch'}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            χ² test p = {formatPValue(r.srmPValue)} (threshold 0.01)
          </p>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
          <span>Treatment {formatNumber(r.treatment.n)}</span>
          <span>Control {formatNumber(r.control.n)}</span>
        </div>
        <div className="relative flex h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div className="bg-primary" style={{ width: `${observed * 100}%` }} />
          <div className="bg-foreground/30" style={{ width: `${(1 - observed) * 100}%` }} />
          <span className="absolute inset-y-0 w-0.5 bg-card" style={{ left: `${r.expectedRatio * 100}%` }} />
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Expected split</dt>
          <dd className="font-mono tabular-nums">{(r.expectedRatio * 100).toFixed(1)}%</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Observed split</dt>
          <dd className="font-mono tabular-nums">{(observed * 100).toFixed(1)}%</dd>
        </div>
      </dl>
    </div>
  )
}
