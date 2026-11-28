import { FlaskRound } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DemoBadge({ className, label = 'Demo data' }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-medium text-[oklch(0.45_0.1_60)]',
        className,
      )}
      title="Illustrative demonstration data – not real experimental findings"
    >
      <FlaskRound className="size-3" aria-hidden="true" />
      {label}
    </span>
  )
}
