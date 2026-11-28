import { Calculator } from 'lucide-react'
import type { ApiEnvelope, PowerAnalysisResult } from '@/lib/types'
import { StatTile } from '@/components/shared/stat-tile'
import { DemoBadge } from '@/components/shared/demo-badge'
import { EmptyState } from '@/components/shared/states'
import { formatNumber } from '@/lib/format'

export function PowerResult({ result }: { result: ApiEnvelope<PowerAnalysisResult> | null }) {
  if (!result) {
    return (
      <EmptyState
        icon={Calculator}
        title="No power analysis yet"
        description="Set significance, power and minimum detectable effect, then run the analysis."
      />
    )
  }
  const r = result.data
  return (
    <div className="flex flex-col gap-4" aria-live="polite">
      {result.source === 'demo' && (
        <div>
          <DemoBadge />
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <StatTile label="Sample per group" value={formatNumber(r.samplePerGroup)} emphasis />
        <StatTile label="Total sample" value={formatNumber(r.totalSample)} />
        <StatTile label="Estimated duration" value={`${r.estimatedDays} days`} />
        <StatTile label="Daily visits / group" value={formatNumber(r.dailyTrafficPerGroup)} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">Assumptions</p>
        <ul className="flex flex-col gap-1.5 text-xs text-muted-foreground">
          {r.assumptions.map((a) => (
            <li key={a} className="flex gap-2">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
