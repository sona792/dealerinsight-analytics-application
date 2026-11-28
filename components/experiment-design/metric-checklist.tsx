'use client'

import { cn } from '@/lib/utils'

interface MetricChecklistProps {
  legend: string
  hint: string
  metrics: readonly string[]
  selected: string[]
  disabled?: string[]
  onChange: (next: string[]) => void
}

export function MetricChecklist({ legend, hint, metrics, selected, disabled = [], onChange }: MetricChecklistProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium">{legend}</legend>
      <p className="-mt-1 text-xs text-muted-foreground">{hint}</p>
      <div className="flex flex-wrap gap-2">
        {metrics.map((m) => {
          const isDisabled = disabled.includes(m)
          const checked = selected.includes(m)
          return (
            <label
              key={m}
              className={cn(
                'inline-flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/30',
                checked ? 'border-primary bg-accent/60 text-foreground' : 'text-muted-foreground hover:bg-muted/60',
                isDisabled && 'cursor-not-allowed opacity-40',
              )}
            >
              <input
                type="checkbox"
                className="size-3.5 accent-[var(--primary)]"
                checked={checked}
                disabled={isDisabled}
                onChange={(e) => onChange(e.target.checked ? [...selected, m] : selected.filter((s) => s !== m))}
              />
              {m}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
