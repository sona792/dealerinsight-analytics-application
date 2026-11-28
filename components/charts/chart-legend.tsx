import { cn } from '@/lib/utils'

export function ChartLegend({
  items,
  className,
}: {
  items: { label: string; color: string; variant?: 'dot' | 'line' | 'dashed' | 'area' }[]
  className?: string
}) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground', className)}>
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          {item.variant === 'line' || item.variant === 'dashed' ? (
            <span
              className="h-0 w-4 border-t-2"
              style={{ borderColor: item.color, borderStyle: item.variant === 'dashed' ? 'dashed' : 'solid' }}
              aria-hidden="true"
            />
          ) : item.variant === 'area' ? (
            <span className="h-2.5 w-4 rounded-sm opacity-30" style={{ background: item.color }} aria-hidden="true" />
          ) : (
            <span className="size-2.5 rounded-sm" style={{ background: item.color }} aria-hidden="true" />
          )}
          {item.label}
        </li>
      ))}
    </ul>
  )
}
