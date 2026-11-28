import Link from 'next/link'
import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DemoNotice({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div
      role="note"
      className={cn('flex items-start gap-3 rounded-lg border border-warning/40 bg-warning/8 px-4 py-3 text-sm', className)}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-[oklch(0.5_0.12_60)]" aria-hidden="true" />
      <p className="text-pretty text-foreground/80">
        {children ?? (
          <>
            <span className="font-medium text-foreground">Illustrative demonstration data.</span> These figures are not real
            experimental findings. Results will be computed by the analysis backend once it is{' '}
            <Link href="/settings" className="font-medium text-primary underline-offset-4 hover:underline">
              connected
            </Link>
            .
          </>
        )}
      </p>
    </div>
  )
}
