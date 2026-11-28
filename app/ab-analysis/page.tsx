import type { Metadata } from 'next'
import { AbAnalysisView } from '@/components/ab-analysis/ab-analysis-view'

export const metadata: Metadata = { title: 'A/B Test Analysis' }

export default function AbAnalysisPage() {
  return <AbAnalysisView />
}
