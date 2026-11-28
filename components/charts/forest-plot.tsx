import type { SegmentEffect } from '@/lib/types'
import { formatSignedPct } from '@/lib/format'
import { cn } from '@/lib/utils'

export function ForestPlot({ segments, overall }: { segments: SegmentEffect[]; overall: number }) {
  const min = Math.min(0, ...segments.map((s) => s.ciLow))
  const max = Math.max(0, ...segments.map((s) => s.ciHigh))
  const pad = (max - min) * 0.08
  const lo = min - pad
  const hi = max + pad
  const pos = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`

  return (
    <figure className="flex flex-col gap-1">
      <div className="grid grid-cols-[minmax(7rem,11rem)_1fr_4.5rem] items-center gap-3 pb-2 text-xs font-medium text-muted-foreground">
        <span>Segment</span>
        <span className="text-center">Effect with 95% CI</span>
        <span className="text-right">Effect</span>
      </div>
      <ul className="flex flex-col">
        {segments.map((s) => {
          const crossesZero = s.ciLow <= 0 && s.ciHigh >= 0
          return (
            <li key={s.segment} className="grid grid-cols-[minmax(7rem,11rem)_1fr_4.5rem] items-center gap-3 border-t py-2.5">
              <span className="truncate text-sm" title={s.segment}>
                {s.segment}
              </span>
              <div className="relative h-5" aria-hidden="true">
                <span className="absolute inset-y-0 w-px bg-foreground/40" style={{ left: pos(0) }} />
                <span className="absolute inset-y-0 w-px border-l border-dashed border-primary/50" style={{ left: pos(overall) }} />
                <span
                  className={cn('absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full', crossesZero ? 'bg-muted-foreground/60' : 'bg-primary')}
                  style={{ left: pos(s.ciLow), width: `calc(${pos(s.ciHigh)} - ${pos(s.ciLow)})` }}
                />
                <span
                  className={cn(
                    'absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 ring-2 ring-card',
                    crossesZero ? 'bg-muted-foreground' : 'bg-primary',
                  )}
                  style={{ left: pos(s.effectPct) }}
                />
              </div>
              <span className={cn('text-right font-mono text-sm tabular-nums', crossesZero && 'text-muted-foreground')}>
                {formatSignedPct(s.effectPct)}
              </span>
            </li>
          )
        })}
      </ul>
      <div className="grid grid-cols-[minmax(7rem,11rem)_1fr_4.5rem] gap-3 pt-1 text-[11px] text-muted-foreground">
        <span />
        <div className="relative h-4">
          <span className="absolute -translate-x-1/2" style={{ left: pos(0) }}>
            0
          </span>
          <span className="absolute -translate-x-1/2 text-primary" style={{ left: pos(overall) }}>
            overall
          </span>
        </div>
        <span />
      </div>
      <figcaption className="sr-only">
        Forest plot of treatment effects by segment. Grey intervals cross zero and are not statistically distinguishable from no effect.
      </figcaption>
    </figure>
  )
}
