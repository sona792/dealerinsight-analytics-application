import type { Metadata } from 'next'
import { ExperimentDesignView } from '@/components/experiment-design/experiment-design-view'

export const metadata: Metadata = { title: 'Experiment Design' }

export default function ExperimentDesignPage() {
  return <ExperimentDesignView />
}
