'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity } from 'lucide-react'
import { NAV_ITEMS, findNavItem } from '@/lib/navigation'
import { IS_DEMO_MODE } from '@/lib/api/client'
import { cn } from '@/lib/utils'

interface AppSidebarProps {
  mobileOpen: boolean
  onNavigate: () => void
}

export function AppSidebar({ mobileOpen, onNavigate }: AppSidebarProps) {
  const pathname = usePathname()
  const active = findNavItem(pathname)
  const primary = NAV_ITEMS.filter((i) => i.href !== '/settings')
  const settings = NAV_ITEMS.find((i) => i.href === '/settings')!

  const renderItem = (item: (typeof NAV_ITEMS)[number]) => {
    const isActive = item.href === active.href
    const Icon = item.icon
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={isActive ? 'page' : undefined}
          className={cn(
            'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
            isActive
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-sidebar-muted hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
          )}
        >
          <Icon
            className={cn('size-4 shrink-0', isActive ? 'text-sidebar-primary' : 'text-sidebar-muted group-hover:text-sidebar-foreground')}
            aria-hidden="true"
          />
          {item.title}
        </Link>
      </li>
    )
  }

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform lg:translate-x-0',
        mobileOpen ? 'translate-x-0' : '-translate-x-full',
      )}
      aria-label="Primary navigation"
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <Activity className="size-4" aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-tight">DealerInsight</p>
          <p className="text-[11px] text-sidebar-muted">Experiment & Causal Platform</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col justify-between overflow-y-auto px-3 py-4">
        <div>
          <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-sidebar-muted">Analytics</p>
          <ul className="flex flex-col gap-0.5">{primary.map(renderItem)}</ul>
        </div>
        <div className="flex flex-col gap-3">
          {IS_DEMO_MODE && (
            <div className="rounded-lg border border-sidebar-border bg-sidebar-accent/50 p-3">
              <p className="text-xs font-medium text-sidebar-foreground">Demonstration mode</p>
              <p className="mt-1 text-[11px] leading-relaxed text-sidebar-muted">
                All figures are illustrative sample data. Connect the analysis backend in Settings.
              </p>
            </div>
          )}
          <ul>{renderItem(settings)}</ul>
        </div>
      </nav>
    </aside>
  )
}
