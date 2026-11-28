import {
  BarChart3,
  Database,
  FileText,
  FlaskConical,
  GitCompareArrows,
  LayoutDashboard,
  Layers,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
  description: string
}

export const NAV_ITEMS: NavItem[] = [
  { title: 'Dashboard', href: '/', icon: LayoutDashboard, description: 'Network performance overview' },
  { title: 'Data Management', href: '/data', icon: Database, description: 'Upload and validate datasets' },
  { title: 'Experiment Design', href: '/experiment-design', icon: FlaskConical, description: 'Configure A/B tests' },
  { title: 'A/B Test Analysis', href: '/ab-analysis', icon: BarChart3, description: 'Evaluate experiment results' },
  { title: 'Causal Analysis', href: '/causal', icon: GitCompareArrows, description: 'Difference-in-differences studies' },
  { title: 'Segmentation', href: '/segmentation', icon: Layers, description: 'Heterogeneous treatment effects' },
  { title: 'Reports', href: '/reports', icon: FileText, description: 'Report history and exports' },
  { title: 'Settings', href: '/settings', icon: Settings, description: 'Workspace configuration' },
]

export function findNavItem(pathname: string) {
  return (
    NAV_ITEMS.find((item) => (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href))) ??
    NAV_ITEMS[0]
  )
}
