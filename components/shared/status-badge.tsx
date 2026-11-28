import { cn } from '@/lib/utils'

export type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

const toneClasses: Record<Tone, string> = {
  success: 'bg-success/10 text-[oklch(0.42_0.1_160)] ring-success/25',
  warning: 'bg-warning/12 text-[oklch(0.45_0.1_60)] ring-warning/35',
  danger: 'bg-destructive/10 text-destructive ring-destructive/25',
  info: 'bg-primary/10 text-primary ring-primary/25',
  neutral: 'bg-muted text-muted-foreground ring-border',
}

const dotClasses: Record<Tone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
  info: 'bg-primary',
  neutral: 'bg-muted-foreground',
}

export function StatusBadge({ tone, children, className, pulse }: { tone: Tone; children: React.ReactNode; className?: string; pulse?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset',
        toneClasses[tone],
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', dotClasses[tone], pulse && 'animate-pulse')} aria-hidden="true" />
      {children}
    </span>
  )
}
