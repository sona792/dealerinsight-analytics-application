'use client'

import Link from 'next/link'
import { FlaskConical, Upload } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { ChartSkeleton, EmptyState, ErrorState, LoadingState } from '@/components/shared/states'
import { DemoNotice } from '@/components/shared/demo-notice'
import { GroupComparisonChart } from '@/components/charts/group-comparison-chart'
import { TrendChart } from '@/components/charts/trend-chart'
import { useDashboardSummary } from '@/hooks/use-analytics'
import { KpiCards, KpiCardsSkeleton } from './kpi-cards'
import { RecentExperimentsTable } from './recent-experiments-table'
import { DataQualityPanel } from './data-quality-panel'

export function DashboardView() {
  const { data, error, isLoading, mutate } = useDashboardSummary()
  const summary = data?.data
  const demo = data?.source === 'demo'

  return (
    <>
      <PageHeader
        title="Network performance"
        description="Key service and warranty metrics across all dealerships, with the latest experiment activity."
        actions={
          <>
            <Link href="/data" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                <Upload data-icon="inline-start" />
                Upload data
              </Link>
            <Link href="/experiment-design" className={buttonVariants({ size: 'sm' })}>
                <FlaskConical data-icon="inline-start" />
                New experiment
              </Link>
          </>
        }
      />

      {demo && <DemoNotice className="mb-6" />}

      {error ? (
        <ErrorState error={error} onRetry={() => mutate()} />
      ) : (
        <div className="flex flex-col gap-6">
          {isLoading || !summary ? <KpiCardsSkeleton /> : <KpiCards kpis={summary.kpis} />}

          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard
              title="Treatment vs. control"
              description="Active experiment groups, current period"
              demo={demo}
            >
              {isLoading || !summary ? <ChartSkeleton /> : <GroupComparisonChart data={summary.groupComparison} />}
            </SectionCard>
            <SectionCard title="Monthly performance" description="Service volume and revenue per visit" demo={demo}>
              {isLoading || !summary ? <ChartSkeleton /> : <TrendChart data={summary.monthlyTrend} />}
            </SectionCard>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <SectionCard
              title="Recent experiments"
              description="Latest A/B tests across the network"
              className="lg:col-span-2"
              action={
                <Link href="/ab-analysis" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>View analysis</Link>
              }
            >
              {isLoading || !summary ? (
                <LoadingState rows={5} />
              ) : summary.recentExperiments.length === 0 ? (
                <EmptyState
                  icon={FlaskConical}
                  title="No experiments yet"
                  description="Design your first A/B test to start measuring impact."
                />
              ) : (
                <RecentExperimentsTable experiments={summary.recentExperiments} />
              )}
            </SectionCard>
            <SectionCard title="Data quality" description="Validation status per dataset">
              {isLoading || !summary ? <LoadingState rows={5} /> : <DataQualityPanel items={summary.dataQuality} />}
            </SectionCard>
          </div>
        </div>
      )}
    </>
  )
}
