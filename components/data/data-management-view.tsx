'use client'

import { Database } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { EmptyState, ErrorState, LoadingState } from '@/components/shared/states'
import { StatTile } from '@/components/shared/stat-tile'
import { useDatasets } from '@/hooks/use-analytics'
import { api } from '@/lib/api/client'
import { formatNumber } from '@/lib/format'
import type { DatasetCategory } from '@/lib/types'
import { UploadPanel } from './upload-panel'
import { DatasetsTable } from './datasets-table'

export function DataManagementView() {
  const { data, error, isLoading, mutate } = useDatasets()
  const datasets = data?.data ?? []
  const demo = data?.source === 'demo'

  async function handleUpload(category: DatasetCategory, file: File) {
    await api.uploadDataset(category, file)
    await mutate()
  }

  const totalRows = datasets.reduce((sum, d) => sum + (d.rowCount ?? 0), 0)
  const withIssues = datasets.filter((d) => d.qualityStatus === 'warnings' || d.qualityStatus === 'failed').length
  const inFlight = datasets.filter((d) => d.processingStatus === 'queued' || d.processingStatus === 'processing').length

  return (
    <>
      <PageHeader
        title="Data management"
        description="Upload dealership datasets for processing. Files are validated by the analysis backend before they become available for experiments."
      />

      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile label="Datasets" value={isLoading ? '—' : datasets.length} />
          <StatTile label="Total rows" value={isLoading ? '—' : formatNumber(totalRows)} />
          <StatTile label="Processing" value={isLoading ? '—' : inFlight} hint="Queued or running" />
          <StatTile label="Quality flags" value={isLoading ? '—' : withIssues} hint="Warnings or failures" />
        </div>

        <SectionCard title="Upload dataset" description="Select the dataset type, then add a file.">
          <UploadPanel onUpload={handleUpload} />
        </SectionCard>

        <SectionCard title="Uploaded files" description="Processing and validation status" demo={demo}>
          {error ? (
            <ErrorState error={error} onRetry={() => mutate()} />
          ) : isLoading ? (
            <LoadingState rows={6} />
          ) : datasets.length === 0 ? (
            <EmptyState icon={Database} title="No datasets uploaded" description="Upload your first file above to get started." />
          ) : (
            <DatasetsTable datasets={datasets} />
          )}
        </SectionCard>
      </div>
    </>
  )
}
