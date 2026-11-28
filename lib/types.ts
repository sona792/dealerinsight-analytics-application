/**
 * Domain contracts shared with the future Python FastAPI analysis backend.
 * The frontend only renders these shapes; every statistic is computed server-side.
 */

export type DataSource = 'demo' | 'live'

export interface ApiEnvelope<T> {
  source: DataSource
  generatedAt: string
  data: T
}

export interface KpiMetric {
  id: string
  label: string
  value: number
  format: 'number' | 'percent' | 'currency'
  changePct: number
  /** Whether an increase is good for the business (e.g. revenue) or bad (e.g. claim rate). */
  higherIsBetter: boolean
  sparkline: number[]
}

export interface GroupComparisonPoint {
  metric: string
  treatment: number
  control: number
  unit: string
}

export interface MonthlyTrendPoint {
  month: string
  serviceVisits: number
  revenuePerVisit: number
  warrantyClaimRate: number
}

export type ExperimentStatus = 'draft' | 'running' | 'completed' | 'paused'

export interface ExperimentSummary {
  id: string
  name: string
  primaryMetric: string
  status: ExperimentStatus
  dealerships: number
  startDate: string
  endDate: string | null
  liftPct: number | null
  pValue: number | null
}

export interface DataQualityItem {
  dataset: string
  completeness: number
  validity: number
  freshnessHours: number
  issues: number
}

export interface DashboardSummary {
  totalDealerships: number
  kpis: KpiMetric[]
  groupComparison: GroupComparisonPoint[]
  monthlyTrend: MonthlyTrendPoint[]
  recentExperiments: ExperimentSummary[]
  dataQuality: DataQualityItem[]
}

export type DatasetCategory =
  | 'vehicle-sales'
  | 'service-job-cards'
  | 'warranty-claims'
  | 'experiment-data'
  | 'historical-dealership'

export type ProcessingStatus = 'queued' | 'processing' | 'processed' | 'failed'
export type QualityStatus = 'passed' | 'warnings' | 'failed' | 'pending'

export interface UploadedDataset {
  id: string
  category: DatasetCategory
  fileName: string
  uploadedAt: string
  rowCount: number | null
  sizeBytes: number
  processingStatus: ProcessingStatus
  qualityStatus: QualityStatus
}

export interface ExperimentDesignInput {
  name: string
  hypothesis: string
  treatmentGroup: string[]
  controlGroup: string[]
  primaryMetric: string
  secondaryMetrics: string[]
  guardrailMetrics: string[]
  alpha: number
  power: number
  mdePct: number
}

export interface PowerAnalysisResult {
  samplePerGroup: number
  totalSample: number
  estimatedDays: number
  dailyTrafficPerGroup: number
  assumptions: string[]
}

export interface BalanceCheck {
  covariate: string
  treatmentMean: number
  controlMean: number
  standardizedDiff: number
  balanced: boolean
}

export interface AbTestResult {
  experimentId: string
  experimentName: string
  primaryMetric: string
  unit: string
  treatment: { n: number; mean: number; sd: number }
  control: { n: number; mean: number; sd: number }
  expectedRatio: number
  srmPValue: number
  effect: number
  effectPct: number
  ciLow: number
  ciHigh: number
  confidenceLevel: number
  pValue: number
  alpha: number
  balance: BalanceCheck[]
  recommendation: string
  dailyEffect: { day: string; effect: number; ciLow: number; ciHigh: number }[]
}

export interface DidPeriodPoint {
  period: string
  treatment: number
  control: number
  phase: 'pre' | 'post'
}

export interface AssumptionCheck {
  name: string
  description: string
  status: 'passed' | 'warning' | 'failed'
  detail: string
}

export interface CausalResult {
  analysisName: string
  outcome: string
  unit: string
  treatmentRegions: string[]
  controlRegions: string[]
  interventionPeriod: string
  series: DidPeriodPoint[]
  prePost: {
    treatmentPre: number
    treatmentPost: number
    controlPre: number
    controlPost: number
  }
  estimate: number
  ciLow: number
  ciHigh: number
  pValue: number
  confidenceLevel: number
  assumptions: AssumptionCheck[]
}

export type SegmentDimension = 'dealership' | 'region' | 'vehicle-category' | 'customer-group'

export interface SegmentEffect {
  segment: string
  n: number
  effectPct: number
  ciLow: number
  ciHigh: number
  pValue: number
}

export interface SegmentationResult {
  dimension: SegmentDimension
  experimentName: string
  overallEffectPct: number
  segments: SegmentEffect[]
}

export type ReportType = 'A/B Test' | 'Causal Analysis' | 'Segmentation' | 'Dashboard Snapshot'

export interface ReportRecord {
  id: string
  title: string
  type: ReportType
  experiment: string
  author: string
  createdAt: string
  format: 'PDF' | 'XLSX' | 'CSV'
  sizeKb: number
  summary: string
}
