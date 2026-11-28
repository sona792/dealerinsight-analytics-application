import type { DataQualityItem } from '@/lib/types'
import { StatusBadge } from '@/components/shared/status-badge'
import { cn } from '@/lib/utils'

function scoreTone(v: number) {
  if (v >= 97) return 'bg-success'
  if (v >= 92) return 'bg-warning'
  return 'bg-destructive'
}

function freshness(hours: number) {
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

export function DataQualityPanel({ items }: { items: DataQualityItem[] }) {
  return (
    <ul className="flex flex-col divide-y">
      {items.map((item) => {
        const score = (item.completeness + item.validity) / 2
        return (
          <li key={item.dataset} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium">{item.dataset}</p>
              {item.issues === 0 ? (
                <StatusBadge tone="success">No issues</StatusBadge>
              ) : (
                <StatusBadge tone={item.issues > 20 ? 'danger' : 'warning'}>
                  {item.issues} {item.issues === 1 ? 'issue' : 'issues'}
                </StatusBadge>
              )}
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
              role="meter"
              aria-label={`${item.dataset} quality score`}
              aria-valuenow={Math.round(score)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className={cn('h-full rounded-full', scoreTone(score))} style={{ width: `${score}%` }} />
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>
                Completeness <span className="font-mono text-foreground tabular-nums">{item.completeness.toFixed(1)}%</span>
              </span>
              <span>
                Validity <span className="font-mono text-foreground tabular-nums">{item.validity.toFixed(1)}%</span>
              </span>
              <span>Updated {freshness(item.freshnessHours)}</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
