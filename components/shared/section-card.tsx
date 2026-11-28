import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DemoBadge } from './demo-badge'
import { cn } from '@/lib/utils'

interface SectionCardProps {
  title: string
  description?: string
  action?: React.ReactNode
  demo?: boolean
  children: React.ReactNode
  className?: string
  contentClassName?: string
}

export function SectionCard({ title, description, action, demo, children, className, contentClassName }: SectionCardProps) {
  return (
    <Card className={cn('gap-4 py-5 shadow-xs [--card-spacing:--spacing(5)]', className)}>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2 font-semibold">
          {title}
          {demo && <DemoBadge />}
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent className={contentClassName}>{children}</CardContent>
    </Card>
  )
}
