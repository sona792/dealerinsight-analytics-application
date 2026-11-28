import { Lightbulb, OctagonAlert } from 'lucide-react'
import type { AbTestResult } from '@/lib/types'
import { cn } from '@/lib/utils'

export function Recommendation({ result: r }: { result: AbTestResult }) {
  const blocked = r.srmPValue < 0.01
  const Icon = blocked ? OctagonAlert : Lightbulb
  const verdict = blocked ? 'Investigate before deciding' : r.pValue < r.alpha && r.effect > 0 ? 'Evidence supports roll-out' : 'Insufficient evidence'

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span
          className={cn(
            'flex size-8 items-center justify-center rounded-lg',
            blocked ? 'bg-destructive/10 text-destructive' : 'bg-accent text-primary',
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold">{verdict}</p>
      </div>
      <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{r.recommendation}</p>
    </div>
  )
}
