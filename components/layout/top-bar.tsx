'use client'

import { usePathname } from 'next/navigation'
import { Bell, ChevronDown, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { findNavItem } from '@/lib/navigation'
import { DemoBadge } from '@/components/shared/demo-badge'
import { IS_DEMO_MODE } from '@/lib/api/client'

export function TopBar({ onOpenNav }: { onOpenNav: () => void }) {
  const pathname = usePathname()
  const current = findNavItem(pathname)

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur md:px-8">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onOpenNav} aria-label="Open navigation">
        <Menu />
      </Button>

      <div className="flex min-w-0 flex-1 items-center gap-2 text-sm">
        <span className="hidden font-semibold text-foreground sm:inline">DealerInsight</span>
        <span className="hidden text-muted-foreground sm:inline" aria-hidden="true">
          /
        </span>
        <h1 className="truncate font-medium text-foreground">{current.title}</h1>
        {IS_DEMO_MODE && <DemoBadge className="ml-1 hidden md:inline-flex" />}
      </div>

      <div className="flex items-center gap-1 md:gap-3">
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications, 3 unread">
          <Bell />
          <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive ring-2 ring-card" aria-hidden="true" />
        </Button>
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 pl-1 transition-colors hover:bg-muted"
          aria-label="User menu for Priya Natarajan"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            PN
          </span>
          <span className="hidden text-left leading-tight md:block">
            <span className="block text-sm font-medium">Priya Natarajan</span>
            <span className="block text-xs text-muted-foreground">Lead Data Scientist</span>
          </span>
          <ChevronDown className="hidden size-4 text-muted-foreground md:block" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
