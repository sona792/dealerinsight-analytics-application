import type { Metadata } from 'next'
import { DataManagementView } from '@/components/data/data-management-view'

export const metadata: Metadata = { title: 'Data Management' }

export default function DataPage() {
  return <DataManagementView />
}
