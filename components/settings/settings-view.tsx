import { CheckCircle2, CircleDashed } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { StatusBadge } from '@/components/shared/status-badge'
import { ANALYSIS_API_URL, IS_DEMO_MODE } from '@/lib/api/client'

const ENDPOINTS = [
  ['GET', '/v1/dashboard/summary', 'KPIs, trends and group comparison'],
  ['GET', '/v1/datasets', 'Uploaded datasets and validation status'],
  ['POST', '/v1/datasets/upload', 'Multipart CSV upload (category, file)'],
  ['POST', '/v1/experiments/power', 'Sample size and duration'],
  ['GET', '/v1/experiments/ab', 'Experiments with readouts'],
  ['GET', '/v1/experiments/ab/{id}/result', 'Effect, CI, p-value, SRM and balance'],
  ['GET', '/v1/causal/did', 'Difference-in-differences result'],
  ['GET', '/v1/segmentation?dimension=', 'Heterogeneous treatment effects'],
  ['GET', '/v1/reports', 'Report history'],
] as const

export function SettingsView() {
  return (
    <>
      <PageHeader title="Settings" description="Workspace configuration and analysis backend connection." />
      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="Analysis backend" description="All statistics are computed by the Python FastAPI service.">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              {IS_DEMO_MODE ? (
                <CircleDashed className="size-5 text-warning" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
              )}
              <div>
                <p className="text-sm font-medium">{IS_DEMO_MODE ? 'Not connected' : 'Connected'}</p>
                <p className="text-xs text-muted-foreground">{IS_DEMO_MODE ? 'Showing labelled demo data' : 'Live results from API'}</p>
              </div>
              <StatusBadge tone={IS_DEMO_MODE ? 'warning' : 'success'} className="ml-auto">
                {IS_DEMO_MODE ? 'Demo' : 'Live'}
              </StatusBadge>
            </div>
            <dl className="rounded-lg border bg-muted/40 p-3 text-sm">
              <dt className="text-xs text-muted-foreground">NEXT_PUBLIC_ANALYSIS_API_URL</dt>
              <dd className="mt-1 font-mono text-xs break-all">{ANALYSIS_API_URL || 'not set'}</dd>
            </dl>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Set this variable in the project&apos;s Vars settings to point at your FastAPI deployment. The frontend never
              computes statistics itself.
            </p>
          </div>
        </SectionCard>

        <SectionCard title="API contract" description="Endpoints the frontend expects" className="lg:col-span-2">
          <ul className="flex flex-col divide-y">
            {ENDPOINTS.map(([method, path, desc]) => (
              <li key={path} className="flex flex-wrap items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                <span
                  className={`w-12 rounded px-1.5 py-0.5 text-center font-mono text-[10px] font-semibold ${
                    method === 'GET' ? 'bg-accent text-primary' : 'bg-success/10 text-success'
                  }`}
                >
                  {method}
                </span>
                <code className="font-mono text-xs">{path}</code>
                <span className="ml-auto text-xs text-muted-foreground">{desc}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </>
  )
}
