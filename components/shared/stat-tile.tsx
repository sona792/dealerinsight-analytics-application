import { cn } from '@/lib/utils'

interface StatTileProps {
  label: string
  value: React.ReactNode
  hint?: React.ReactNode
  className?: string
  emphasis?: boolean
}

export function StatTile({ label, value, hint, className, emphasis }: StatTileProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', emphasis && 'border-primary/30 bg-accent/50', className)}>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1.5 font-mono text-xl font-semibold tracking-tight tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}
