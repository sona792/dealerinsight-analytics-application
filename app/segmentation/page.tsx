import type { Metadata } from 'next'
import { SegmentationView } from '@/components/segmentation/segmentation-view'

export const metadata: Metadata = { title: 'Segmentation' }

export default function SegmentationPage() {
  return <SegmentationView />
}
