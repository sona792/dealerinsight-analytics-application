import type { ExperimentStatus, ProcessingStatus, QualityStatus } from '@/lib/types'
import { StatusBadge, type Tone } from './status-badge'

const experimentTone: Record<ExperimentStatus, [Tone, string]> = {
  running: ['info', 'Running'],
  completed: ['success', 'Completed'],
  paused: ['warning', 'Paused'],
  draft: ['neutral', 'Draft'],
}

const processingTone: Record<ProcessingStatus, [Tone, string]> = {
  queued: ['neutral', 'Queued'],
  processing: ['info', 'Processing'],
  processed: ['success', 'Processed'],
  failed: ['danger', 'Failed'],
}

const qualityTone: Record<QualityStatus, [Tone, string]> = {
  passed: ['success', 'Passed'],
  warnings: ['warning', 'Warnings'],
  failed: ['danger', 'Failed'],
  pending: ['neutral', 'Pending'],
}

export function ExperimentStatusBadge({ status }: { status: ExperimentStatus }) {
  const [tone, label] = experimentTone[status]
  return (
    <StatusBadge tone={tone} pulse={status === 'running'}>
      {label}
    </StatusBadge>
  )
}

export function ProcessingStatusBadge({ status }: { status: ProcessingStatus }) {
  const [tone, label] = processingTone[status]
  return (
    <StatusBadge tone={tone} pulse={status === 'processing'}>
      {label}
    </StatusBadge>
  )
}

export function QualityStatusBadge({ status }: { status: QualityStatus }) {
  const [tone, label] = qualityTone[status]
  return <StatusBadge tone={tone}>{label}</StatusBadge>
}
