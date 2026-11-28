/**
 * Single data-access layer for DealerInsight.
 *
 * - When NEXT_PUBLIC_ANALYSIS_API_URL is set, every request goes to the Python FastAPI
 *   analysis backend, which owns all statistical computation.
 * - When it is not set, requests resolve against labelled demonstration fixtures so the
 *   UI can be explored. Demo responses are tagged `source: 'demo'` and rendered with a
 *   visible demonstration badge.
 *
 * Raw dataset storage is intended to move to Supabase (Storage + Postgres); the FastAPI
 * backend reads from there. The UI only ever talks to this module.
 */
import type {
  AbTestResult,
  ApiEnvelope,
  CausalResult,
  DashboardSummary,
  DatasetCategory,
  ExperimentDesignInput,
  PowerAnalysisResult,
  ReportRecord,
  SegmentDimension,
  SegmentationResult,
  UploadedDataset,
} from '@/lib/types'
import {
  abExperimentsFixture,
  abResultFixture,
  causalFixture,
  dashboardFixture,
  datasetsFixture,
  reportsFixture,
  segmentationFixture,
} from '@/lib/demo/fixtures'

export const ANALYSIS_API_URL = process.env.NEXT_PUBLIC_ANALYSIS_API_URL ?? ''
export const IS_DEMO_MODE = ANALYSIS_API_URL === ''

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const DEMO_LATENCY_MS = 650

function demo<T>(data: T): Promise<ApiEnvelope<T>> {
  return new Promise((resolve) =>
    setTimeout(
      () => resolve({ source: 'demo', generatedAt: new Date().toISOString(), data: structuredClone(data) }),
      DEMO_LATENCY_MS,
    ),
  )
}

async function live<T>(path: string, init?: RequestInit): Promise<ApiEnvelope<T>> {
  const res = await fetch(`${ANALYSIS_API_URL}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body && !(init.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
  })
  if (!res.ok) {
    throw new ApiError(`Analysis service responded with ${res.status}`, res.status)
  }
  const data = (await res.json()) as T
  return { source: 'live', generatedAt: new Date().toISOString(), data }
}

const sessionUploads: UploadedDataset[] = []

export const api = {
  getDashboardSummary: () =>
    IS_DEMO_MODE ? demo<DashboardSummary>(dashboardFixture) : live<DashboardSummary>('/v1/dashboard/summary'),

  listDatasets: () =>
    IS_DEMO_MODE
      ? demo<UploadedDataset[]>([...sessionUploads, ...datasetsFixture])
      : live<UploadedDataset[]>('/v1/datasets'),

  uploadDataset: async (category: DatasetCategory, file: File) => {
    if (IS_DEMO_MODE) {
      const record: UploadedDataset = {
        id: `local-${crypto.randomUUID()}`,
        category,
        fileName: file.name,
        uploadedAt: new Date().toISOString(),
        rowCount: null,
        sizeBytes: file.size,
        processingStatus: 'queued',
        qualityStatus: 'pending',
      }
      sessionUploads.unshift(record)
      return demo(record)
    }
    const body = new FormData()
    body.append('category', category)
    body.append('file', file)
    return live<UploadedDataset>('/v1/datasets', { method: 'POST', body })
  },

  runPowerAnalysis: (input: ExperimentDesignInput) =>
    IS_DEMO_MODE
      ? demo<PowerAnalysisResult>({
          samplePerGroup: 3840,
          totalSample: 7680,
          estimatedDays: 42,
          dailyTrafficPerGroup: 92,
          assumptions: [
            'Demo response – not computed from your inputs.',
            'The FastAPI backend will compute sample size from baseline variance of the selected metric.',
            'Two-sided test with equal allocation between groups.',
          ],
        })
      : live<PowerAnalysisResult>('/v1/experiments/power-analysis', {
          method: 'POST',
          body: JSON.stringify(input),
        }),

  listAbExperiments: () =>
    IS_DEMO_MODE
      ? demo(abExperimentsFixture)
      : live<{ id: string; name: string }[]>('/v1/experiments?analysed=true'),

  getAbResult: (experimentId: string) =>
    IS_DEMO_MODE
      ? demo<AbTestResult>(abResultFixture(experimentId))
      : live<AbTestResult>(`/v1/experiments/${encodeURIComponent(experimentId)}/ab-result`),

  getCausalResult: () =>
    IS_DEMO_MODE ? demo<CausalResult>(causalFixture) : live<CausalResult>('/v1/causal/did'),

  getSegmentation: (dimension: SegmentDimension) =>
    IS_DEMO_MODE
      ? demo<SegmentationResult>(segmentationFixture(dimension))
      : live<SegmentationResult>(`/v1/segmentation?dimension=${dimension}`),

  listReports: () =>
    IS_DEMO_MODE ? demo<ReportRecord[]>(reportsFixture) : live<ReportRecord[]>('/v1/reports'),

  reportDownloadUrl: (id: string) =>
    IS_DEMO_MODE ? null : `${ANALYSIS_API_URL}/v1/reports/${encodeURIComponent(id)}/download`,
}
