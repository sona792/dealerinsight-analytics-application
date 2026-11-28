import type { Metadata } from 'next'
import { CausalView } from '@/components/causal/causal-view'

export const metadata: Metadata = { title: 'Causal Analysis' }

export default function CausalPage() {
  return <CausalView />
}
