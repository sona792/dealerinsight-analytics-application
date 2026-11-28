'use client'

import { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { NativeSelect } from '@/components/shared/native-select'
import { DemoNotice } from '@/components/shared/demo-notice'
import { ChartSkeleton, EmptyState, ErrorState, LoadingState } from '@/components/shared/states'
import { EffectOverTimeChart } from '@/components/charts/effect-over-time-chart'
import { useAbExperiments, useAbResult } from '@/hooks/use-analytics'
import { EffectSummary } from './effect-summary'
import { SrmCheck } from './srm-check'
import { BalanceTable } from './balance-table'
import { Recommendation } from './recommendation'

export function AbAnalysisView() {
  const experiments = useAbExperiments()
  const list = experiments.data?.data ?? []
  const [selected, setSelected] = useState<string | null>(null)
  const experimentId = selected ?? list[0]?.id ?? null
  const { data, error, isLoading, mutate } = useAbResult(experimentId)
  const result = data?.data
  const demo = data?.source === 'demo'
  const loading = experiments.isLoading || isLoading || (!result && !error && !!experimentId)

  return (
    <>
      <PageHeader
        title="A/B test analysis"
        description="Treatment effect, uncertainty and validity checks for a completed or running experiment."
        actions={
          <div className="flex items-center gap-2">
            <label htmlFor="experiment-select" className="text-sm text-muted-foreground">
              Experiment
            </label>
            <NativeSelect
              id="experiment-select"
              className="w-64"
              value={experimentId ?? ''}
              onChange={(e) => setSelected(e.target.value)}
              disabled={list.length === 0}
            >
              {list.map((exp) => (
                <option key={exp.id} value={exp.id}>
                  {exp.name}
                </option>
              ))}
            </NativeSelect>
          </div>
        }
      />

      {demo && <DemoNotice className="mb-6" />}

      {experiments.error || error ? (
        <ErrorState
          error={experiments.error ?? error}
          onRetry={() => {
            experiments.mutate()
            mutate()
          }}
        />
      ) : !experiments.isLoading && list.length === 0 ? (
        <EmptyState
          icon={BarChart3}
          title="No analysed experiments"
          description="Experiments appear here once the backend has produced a readout."
        />
      ) : (
        <div className="flex flex-col gap-6">
          {loading || !result ? <LoadingState rows={3} /> : <EffectSummary result={result} />}

          <div className="grid gap-6 lg:grid-cols-3">
            <SectionCard
              title="Effect over time"
              description={result ? `Cumulative difference in ${result.primaryMetric.toLowerCase()}` : undefined}
              className="lg:col-span-2"
              demo={demo}
            >
              {loading || !result ? <ChartSkeleton /> : <EffectOverTimeChart data={result.dailyEffect} unit={result.unit} />}
            </SectionCard>
            <SectionCard title="Sample ratio mismatch" description="Checks that assignment worked as designed.">
              {loading || !result ? <LoadingState rows={4} /> : <SrmCheck result={result} />}
            </SectionCard>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <SectionCard title="Covariate balance" description="Standardised mean differences; |SMD| above 0.1 is flagged." className="lg:col-span-2">
              {loading || !result ? <LoadingState rows={5} /> : <BalanceTable rows={result.balance} />}
            </SectionCard>
            <SectionCard title="Recommendation">
              {loading || !result ? <LoadingState rows={3} /> : <Recommendation result={result} />}
            </SectionCard>
          </div>
        </div>
      )}
    </>
  )
}
