import type { AbTestResult } from '@/lib/types'
import { StatTile } from '@/components/shared/stat-tile'
import { StatusBadge } from '@/components/shared/status-badge'
import { formatNumber, formatPValue, formatSignedPct } from '@/lib/format'

export function EffectSummary({ result: r }: { result: AbTestResult }) {
  const significant = r.pValue < r.alpha
  const level = Math.round(r.confidenceLevel * 100)
  const sign = (n: number) => `${n > 0 ? '+' : ''}${n}`

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      <StatTile
        label="Treatment mean"
        value={`${r.treatment.mean}${r.unit === '%' ? '%' : ` ${r.unit}`}`}
        hint={`n = ${formatNumber(r.treatment.n)} · sd ${r.treatment.sd}`}
      />
      <StatTile
        label="Control mean"
        value={`${r.control.mean}${r.unit === '%' ? '%' : ` ${r.unit}`}`}
        hint={`n = ${formatNumber(r.control.n)} · sd ${r.control.sd}`}
      />
      <StatTile
        label="Absolute effect"
        value={`${sign(r.effect)}${r.unit === '%' ? ' pp' : ` ${r.unit}`}`}
        hint={`Relative lift ${formatSignedPct(r.effectPct)}`}
        emphasis
      />
      <StatTile
        label={`${level}% confidence interval`}
        value={`[${sign(r.ciLow)}, ${sign(r.ciHigh)}]`}
        hint={r.ciLow > 0 || r.ciHigh < 0 ? 'Excludes zero' : 'Includes zero'}
      />
      <StatTile
        label="p-value"
        value={formatPValue(r.pValue)}
        hint={
          <StatusBadge tone={significant ? 'success' : 'neutral'} className="mt-0.5">
            {significant ? `Significant at α = ${r.alpha}` : `Not significant at α = ${r.alpha}`}
          </StatusBadge>
        }
        className="col-span-2 lg:col-span-1"
      />
    </div>
  )
}
