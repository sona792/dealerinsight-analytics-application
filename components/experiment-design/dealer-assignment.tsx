'use client'

import { Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type Assignment = 'treatment' | 'control' | 'excluded'

interface DealerAssignmentProps {
  dealers: readonly string[]
  value: Record<string, Assignment>
  onChange: (next: Record<string, Assignment>) => void
}

const OPTIONS: { id: Assignment; label: string; short: string }[] = [
  { id: 'treatment', label: 'Treatment', short: 'T' },
  { id: 'control', label: 'Control', short: 'C' },
  { id: 'excluded', label: 'Excluded', short: '—' },
]

export function DealerAssignment({ dealers, value, onChange }: DealerAssignmentProps) {
  const counts = { treatment: 0, control: 0, excluded: 0 }
  dealers.forEach((d) => counts[value[d] ?? 'excluded']++)

  function randomise() {
    const shuffled = [...dealers].sort(() => Math.random() - 0.5)
    const next: Record<string, Assignment> = {}
    shuffled.forEach((d, i) => (next[d] = i % 2 === 0 ? 'treatment' : 'control'))
    onChange(next)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-md bg-primary/10 px-2 py-1 font-medium text-primary">Treatment · {counts.treatment}</span>
          <span className="rounded-md bg-muted px-2 py-1 font-medium text-foreground">Control · {counts.control}</span>
          <span className="rounded-md px-2 py-1 text-muted-foreground">Excluded · {counts.excluded}</span>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={randomise}>
          <Shuffle data-icon="inline-start" />
          Randomise assignment
        </Button>
      </div>
      <ul className="grid max-h-80 grid-cols-1 gap-x-6 overflow-y-auto rounded-lg border sm:grid-cols-2">
        {dealers.map((dealer) => {
          const current = value[dealer] ?? 'excluded'
          return (
            <li key={dealer} className="flex items-center justify-between gap-3 border-b px-3 py-2 last:border-b-0">
              <span className="truncate text-sm">{dealer}</span>
              <div role="radiogroup" aria-label={`Assignment for ${dealer}`} className="flex shrink-0 rounded-md border p-0.5">
                {OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={current === opt.id}
                    aria-label={opt.label}
                    title={opt.label}
                    onClick={() => onChange({ ...value, [dealer]: opt.id })}
                    className={cn(
                      'h-6 min-w-7 rounded px-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none',
                      current === opt.id
                        ? opt.id === 'treatment'
                          ? 'bg-primary text-primary-foreground'
                          : opt.id === 'control'
                            ? 'bg-foreground/80 text-background'
                            : 'bg-muted text-muted-foreground'
                        : 'text-muted-foreground hover:bg-muted',
                    )}
                  >
                    {opt.short}
                  </button>
                ))}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
