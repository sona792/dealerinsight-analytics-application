/**
 * ILLUSTRATIVE DEMONSTRATION DATA ONLY.
 * These fixtures stand in for responses from the FastAPI analysis backend so the UI can be
 * reviewed end-to-end. None of these numbers are real experimental findings, and no
 * statistics are calculated in the frontend.
 */
import type {
  AbTestResult,
  CausalResult,
  DashboardSummary,
  ReportRecord,
  SegmentDimension,
  SegmentationResult,
  UploadedDataset,
} from '@/lib/types'

export const DEMO_DEALERSHIPS = [
  'Northgate Motors',
  'Riverside Auto',
  'Summit Car Centre',
  'Harbour Point Motors',
  'Westfield Auto Group',
  'Lakeside Motors',
  'Kingsway Autos',
  'Meadowbrook Cars',
  'Crown Street Motors',
  'Eastbridge Auto',
  'Oakridge Motors',
  'Parkview Autos',
  'Silverline Cars',
  'Valley Road Motors',
  'Highfield Auto',
  'Granite City Motors',
  'Bayside Car Centre',
  'Elmwood Motors',
] as const

export const DEMO_REGIONS = ['North', 'South', 'East', 'West', 'Central'] as const

export const DEMO_METRICS = [
  'Service revenue per visit',
  'Repeat-repair rate',
  'Warranty claim rate',
  'Service visits per week',
  'Customer satisfaction (CSAT)',
  'Parts attach rate',
  'Technician utilisation',
  'Average repair time (hrs)',
] as const

export const dashboardFixture: DashboardSummary = {
  totalDealerships: 18,
  kpis: [
    {
      id: 'dealerships',
      label: 'Total dealerships',
      value: 18,
      format: 'number',
      changePct: 0,
      higherIsBetter: true,
      sparkline: [18, 18, 18, 18, 18, 18, 18, 18],
    },
    {
      id: 'service-visits',
      label: 'Total service visits',
      value: 48216,
      format: 'number',
      changePct: 6.4,
      higherIsBetter: true,
      sparkline: [5400, 5620, 5810, 5750, 6020, 6180, 6310, 6526],
    },
    {
      id: 'warranty-rate',
      label: 'Warranty claim rate',
      value: 0.042,
      format: 'percent',
      changePct: -3.1,
      higherIsBetter: false,
      sparkline: [4.6, 4.5, 4.5, 4.4, 4.3, 4.3, 4.2, 4.2],
    },
    {
      id: 'revenue-per-visit',
      label: 'Avg. service revenue / visit',
      value: 312.4,
      format: 'currency',
      changePct: 4.8,
      higherIsBetter: true,
      sparkline: [288, 292, 295, 301, 299, 305, 309, 312],
    },
    {
      id: 'repeat-repair',
      label: 'Repeat-repair rate',
      value: 0.087,
      format: 'percent',
      changePct: -1.9,
      higherIsBetter: false,
      sparkline: [9.4, 9.2, 9.1, 9.0, 8.9, 8.9, 8.8, 8.7],
    },
  ],
  groupComparison: [
    { metric: 'Revenue / visit', treatment: 326, control: 304, unit: '$' },
    { metric: 'Parts attach', treatment: 64, control: 58, unit: '%' },
    { metric: 'CSAT', treatment: 88, control: 84, unit: 'pts' },
    { metric: 'Tech utilisation', treatment: 79, control: 76, unit: '%' },
    { metric: 'First-time fix', treatment: 91, control: 89, unit: '%' },
  ],
  monthlyTrend: [
    { month: 'Jun', serviceVisits: 5400, revenuePerVisit: 288, warrantyClaimRate: 4.6 },
    { month: 'Jul', serviceVisits: 5620, revenuePerVisit: 292, warrantyClaimRate: 4.5 },
    { month: 'Aug', serviceVisits: 5810, revenuePerVisit: 295, warrantyClaimRate: 4.5 },
    { month: 'Sep', serviceVisits: 5750, revenuePerVisit: 301, warrantyClaimRate: 4.4 },
    { month: 'Oct', serviceVisits: 6020, revenuePerVisit: 299, warrantyClaimRate: 4.3 },
    { month: 'Nov', serviceVisits: 6180, revenuePerVisit: 305, warrantyClaimRate: 4.3 },
    { month: 'Dec', serviceVisits: 6310, revenuePerVisit: 309, warrantyClaimRate: 4.2 },
    { month: 'Jan', serviceVisits: 6526, revenuePerVisit: 312, warrantyClaimRate: 4.2 },
  ],
  recentExperiments: [
    {
      id: 'exp-104',
      name: 'Express service lane pilot',
      primaryMetric: 'Service revenue per visit',
      status: 'running',
      dealerships: 10,
      startDate: '2026-10-06',
      endDate: null,
      liftPct: null,
      pValue: null,
    },
    {
      id: 'exp-103',
      name: 'Digital multi-point inspection',
      primaryMetric: 'Parts attach rate',
      status: 'completed',
      dealerships: 12,
      startDate: '2026-07-14',
      endDate: '2026-09-22',
      liftPct: 7.2,
      pValue: 0.013,
    },
    {
      id: 'exp-102',
      name: 'Technician upskilling programme',
      primaryMetric: 'Repeat-repair rate',
      status: 'completed',
      dealerships: 18,
      startDate: '2026-04-01',
      endDate: '2026-06-30',
      liftPct: -4.1,
      pValue: 0.041,
    },
    {
      id: 'exp-101',
      name: 'SMS service reminders',
      primaryMetric: 'Service visits per week',
      status: 'paused',
      dealerships: 8,
      startDate: '2026-03-02',
      endDate: null,
      liftPct: null,
      pValue: null,
    },
    {
      id: 'exp-105',
      name: 'Loyalty pricing for 5yr+ vehicles',
      primaryMetric: 'Customer satisfaction (CSAT)',
      status: 'draft',
      dealerships: 14,
      startDate: '2026-12-08',
      endDate: null,
      liftPct: null,
      pValue: null,
    },
  ],
  dataQuality: [
    { dataset: 'Vehicle Sales', completeness: 99.1, validity: 98.4, freshnessHours: 6, issues: 2 },
    { dataset: 'Service Job Cards', completeness: 96.7, validity: 95.2, freshnessHours: 2, issues: 14 },
    { dataset: 'Warranty Claims', completeness: 93.8, validity: 97.1, freshnessHours: 26, issues: 9 },
    { dataset: 'Experiment Data', completeness: 99.8, validity: 99.5, freshnessHours: 1, issues: 0 },
    { dataset: 'Historical Dealership', completeness: 88.2, validity: 92.6, freshnessHours: 168, issues: 31 },
  ],
}

export const datasetsFixture: UploadedDataset[] = [
  {
    id: 'ds-01',
    category: 'vehicle-sales',
    fileName: 'vehicle_sales_2026_q3.csv',
    uploadedAt: '2026-11-24T09:12:00Z',
    rowCount: 21480,
    sizeBytes: 4_812_000,
    processingStatus: 'processed',
    qualityStatus: 'passed',
  },
  {
    id: 'ds-02',
    category: 'vehicle-sales',
    fileName: 'vehicle_sales_2026_q2.xlsx',
    uploadedAt: '2026-08-03T14:40:00Z',
    rowCount: 19872,
    sizeBytes: 5_220_000,
    processingStatus: 'processed',
    qualityStatus: 'warnings',
  },
  {
    id: 'ds-03',
    category: 'service-job-cards',
    fileName: 'job_cards_nov_2026.csv',
    uploadedAt: '2026-11-27T07:55:00Z',
    rowCount: null,
    sizeBytes: 12_604_000,
    processingStatus: 'processing',
    qualityStatus: 'pending',
  },
  {
    id: 'ds-04',
    category: 'service-job-cards',
    fileName: 'job_cards_oct_2026.csv',
    uploadedAt: '2026-11-02T10:21:00Z',
    rowCount: 48216,
    sizeBytes: 11_902_000,
    processingStatus: 'processed',
    qualityStatus: 'warnings',
  },
  {
    id: 'ds-05',
    category: 'warranty-claims',
    fileName: 'warranty_claims_ytd.xlsx',
    uploadedAt: '2026-11-20T16:05:00Z',
    rowCount: 3104,
    sizeBytes: 1_480_000,
    processingStatus: 'processed',
    qualityStatus: 'passed',
  },
  {
    id: 'ds-06',
    category: 'warranty-claims',
    fileName: 'warranty_claims_legacy.csv',
    uploadedAt: '2026-11-19T11:47:00Z',
    rowCount: null,
    sizeBytes: 2_010_000,
    processingStatus: 'failed',
    qualityStatus: 'failed',
  },
  {
    id: 'ds-07',
    category: 'experiment-data',
    fileName: 'exp104_assignments.csv',
    uploadedAt: '2026-11-28T08:02:00Z',
    rowCount: null,
    sizeBytes: 640_000,
    processingStatus: 'queued',
    qualityStatus: 'pending',
  },
]

const abBase: Omit<AbTestResult, 'experimentId' | 'experimentName'> = {
  primaryMetric: 'Parts attach rate',
  unit: '%',
  treatment: { n: 6214, mean: 63.8, sd: 18.2 },
  control: { n: 6150, mean: 59.5, sd: 18.6 },
  expectedRatio: 0.5,
  srmPValue: 0.56,
  effect: 4.3,
  effectPct: 7.2,
  ciLow: 1.1,
  ciHigh: 7.5,
  confidenceLevel: 0.95,
  pValue: 0.013,
  alpha: 0.05,
  balance: [
    { covariate: 'Vehicle age (yrs)', treatmentMean: 5.8, controlMean: 5.9, standardizedDiff: -0.03, balanced: true },
    { covariate: 'Prior visits (12m)', treatmentMean: 2.4, controlMean: 2.3, standardizedDiff: 0.04, balanced: true },
    { covariate: 'Odometer (k km)', treatmentMean: 84.2, controlMean: 86.0, standardizedDiff: -0.06, balanced: true },
    { covariate: 'Prior spend ($)', treatmentMean: 298, controlMean: 301, standardizedDiff: -0.02, balanced: true },
    { covariate: 'Fleet customer share', treatmentMean: 0.14, controlMean: 0.11, standardizedDiff: 0.12, balanced: false },
  ],
  recommendation:
    'Illustrative only: the treatment shows a positive effect on the primary metric with guardrails stable. In a real analysis, consider a staged roll-out to remaining dealerships and re-check the fleet-customer imbalance with a covariate-adjusted estimate.',
  dailyEffect: Array.from({ length: 10 }, (_, i) => {
    const effect = [2.1, 5.8, 3.4, 4.9, 4.0, 4.6, 4.2, 4.4, 4.3, 4.3][i]
    const width = [6.2, 5.1, 4.4, 3.9, 3.6, 3.4, 3.3, 3.2, 3.2, 3.2][i]
    return { day: `Wk ${i + 1}`, effect, ciLow: +(effect - width).toFixed(1), ciHigh: +(effect + width).toFixed(1) }
  }),
}

export const abExperimentsFixture: { id: string; name: string }[] = [
  { id: 'exp-103', name: 'Digital multi-point inspection' },
  { id: 'exp-102', name: 'Technician upskilling programme' },
]

export function abResultFixture(experimentId: string): AbTestResult {
  if (experimentId === 'exp-102') {
    return {
      ...abBase,
      experimentId,
      experimentName: 'Technician upskilling programme',
      primaryMetric: 'Repeat-repair rate',
      treatment: { n: 4120, mean: 8.4, sd: 27.7 },
      control: { n: 4410, mean: 8.8, sd: 28.3 },
      srmPValue: 0.002,
      effect: -0.36,
      effectPct: -4.1,
      ciLow: -0.71,
      ciHigh: -0.01,
      pValue: 0.041,
      recommendation:
        'Illustrative only: a sample ratio mismatch was flagged, so the effect estimate should not be trusted until the assignment pipeline is audited. Do not roll out based on this result.',
    }
  }
  return { ...abBase, experimentId, experimentName: 'Digital multi-point inspection' }
}

export const causalFixture: CausalResult = {
  analysisName: 'Regional warranty pre-authorisation policy',
  outcome: 'Warranty claims per 100 service visits',
  unit: 'claims / 100 visits',
  treatmentRegions: ['North', 'East'],
  controlRegions: ['South', 'West', 'Central'],
  interventionPeriod: 'Jul 2026',
  series: [
    { period: 'Jan', treatment: 4.9, control: 4.5, phase: 'pre' },
    { period: 'Feb', treatment: 4.8, control: 4.4, phase: 'pre' },
    { period: 'Mar', treatment: 5.0, control: 4.6, phase: 'pre' },
    { period: 'Apr', treatment: 4.9, control: 4.5, phase: 'pre' },
    { period: 'May', treatment: 5.1, control: 4.7, phase: 'pre' },
    { period: 'Jun', treatment: 5.0, control: 4.6, phase: 'pre' },
    { period: 'Jul', treatment: 4.5, control: 4.6, phase: 'post' },
    { period: 'Aug', treatment: 4.3, control: 4.7, phase: 'post' },
    { period: 'Sep', treatment: 4.2, control: 4.6, phase: 'post' },
    { period: 'Oct', treatment: 4.2, control: 4.7, phase: 'post' },
    { period: 'Nov', treatment: 4.1, control: 4.6, phase: 'post' },
  ],
  prePost: { treatmentPre: 4.95, treatmentPost: 4.26, controlPre: 4.55, controlPost: 4.64 },
  estimate: -0.78,
  ciLow: -1.12,
  ciHigh: -0.44,
  pValue: 0.0008,
  confidenceLevel: 0.95,
  assumptions: [
    {
      name: 'Parallel pre-trends',
      description: 'Treatment and control outcomes move together before the intervention.',
      status: 'passed',
      detail: 'Joint test of pre-period leads not significant (illustrative p = 0.71).',
    },
    {
      name: 'No anticipation',
      description: 'Units did not change behaviour before the policy started.',
      status: 'passed',
      detail: 'June lead coefficient close to zero.',
    },
    {
      name: 'Stable composition',
      description: 'The mix of dealerships and vehicles in each group is stable over time.',
      status: 'warning',
      detail: 'One North dealership changed ownership in Aug 2026; sensitivity analysis recommended.',
    },
    {
      name: 'No spillover (SUTVA)',
      description: 'Control regions are unaffected by the treatment.',
      status: 'passed',
      detail: 'No shared service centres between treatment and control regions.',
    },
  ],
}

const segmentFixtures: Record<SegmentDimension, SegmentationResult['segments']> = {
  dealership: DEMO_DEALERSHIPS.slice(0, 10).map((name, i) => {
    const effect = [9.1, 6.4, 11.2, 3.2, 7.8, -1.4, 8.6, 5.1, 12.4, 4.4][i]
    const half = [4.8, 5.1, 6.2, 4.9, 5.4, 5.8, 4.6, 5.2, 7.1, 4.7][i]
    return {
      segment: name,
      n: [1420, 1180, 980, 1310, 1250, 870, 1390, 1120, 760, 1260][i],
      effectPct: effect,
      ciLow: +(effect - half).toFixed(1),
      ciHigh: +(effect + half).toFixed(1),
      pValue: [0.0003, 0.014, 0.0005, 0.2, 0.005, 0.63, 0.0002, 0.054, 0.0006, 0.067][i],
    }
  }),
  region: [
    { segment: 'North', n: 2810, effectPct: 8.4, ciLow: 4.9, ciHigh: 11.9, pValue: 0.0001 },
    { segment: 'South', n: 2340, effectPct: 5.9, ciLow: 2.1, ciHigh: 9.7, pValue: 0.002 },
    { segment: 'East', n: 2620, effectPct: 7.7, ciLow: 4.0, ciHigh: 11.4, pValue: 0.0001 },
    { segment: 'West', n: 2190, effectPct: 3.1, ciLow: -0.9, ciHigh: 7.1, pValue: 0.13 },
    { segment: 'Central', n: 2404, effectPct: 6.8, ciLow: 3.0, ciHigh: 10.6, pValue: 0.0005 },
  ],
  'vehicle-category': [
    { segment: 'Passenger sedan', n: 3920, effectPct: 6.1, ciLow: 3.1, ciHigh: 9.1, pValue: 0.0001 },
    { segment: 'SUV / crossover', n: 4380, effectPct: 9.3, ciLow: 6.5, ciHigh: 12.1, pValue: 0.0001 },
    { segment: 'Light commercial', n: 1640, effectPct: 2.4, ciLow: -2.4, ciHigh: 7.2, pValue: 0.33 },
    { segment: 'Electric / hybrid', n: 1210, effectPct: 4.8, ciLow: -0.6, ciHigh: 10.2, pValue: 0.08 },
    { segment: 'Premium', n: 1214, effectPct: 10.6, ciLow: 5.3, ciHigh: 15.9, pValue: 0.0001 },
  ],
  'customer-group': [
    { segment: 'Retail – first visit', n: 2160, effectPct: 11.8, ciLow: 7.6, ciHigh: 16.0, pValue: 0.0001 },
    { segment: 'Retail – returning', n: 6120, effectPct: 6.2, ciLow: 3.8, ciHigh: 8.6, pValue: 0.0001 },
    { segment: 'Fleet', n: 1730, effectPct: 1.1, ciLow: -3.3, ciHigh: 5.5, pValue: 0.62 },
    { segment: 'Warranty-only', n: 2354, effectPct: 3.5, ciLow: -0.3, ciHigh: 7.3, pValue: 0.07 },
  ],
}

export function segmentationFixture(dimension: SegmentDimension): SegmentationResult {
  return {
    dimension,
    experimentName: 'Digital multi-point inspection',
    overallEffectPct: 7.2,
    segments: segmentFixtures[dimension],
  }
}

export const reportsFixture: ReportRecord[] = [
  {
    id: 'rpt-018',
    title: 'Digital MPI – final A/B readout',
    type: 'A/B Test',
    experiment: 'Digital multi-point inspection',
    author: 'Priya Natarajan',
    createdAt: '2026-11-25T15:30:00Z',
    format: 'PDF',
    sizeKb: 842,
    summary: 'Primary metric, guardrails, balance checks and roll-out recommendation.',
  },
  {
    id: 'rpt-017',
    title: 'Warranty pre-authorisation DiD study',
    type: 'Causal Analysis',
    experiment: 'Regional warranty pre-authorisation policy',
    author: 'Marcus Lee',
    createdAt: '2026-11-18T10:05:00Z',
    format: 'PDF',
    sizeKb: 1210,
    summary: 'Difference-in-differences estimate, parallel trends and assumption diagnostics.',
  },
  {
    id: 'rpt-016',
    title: 'Segment effects by vehicle category',
    type: 'Segmentation',
    experiment: 'Digital multi-point inspection',
    author: 'Priya Natarajan',
    createdAt: '2026-11-12T09:44:00Z',
    format: 'XLSX',
    sizeKb: 316,
    summary: 'Heterogeneous treatment effects with confidence intervals per segment.',
  },
  {
    id: 'rpt-015',
    title: 'October network performance snapshot',
    type: 'Dashboard Snapshot',
    experiment: '—',
    author: 'Alex Morgan',
    createdAt: '2026-11-01T08:00:00Z',
    format: 'PDF',
    sizeKb: 604,
    summary: 'KPI overview across 18 dealerships with month-over-month trends.',
  },
  {
    id: 'rpt-014',
    title: 'Technician upskilling – SRM investigation',
    type: 'A/B Test',
    experiment: 'Technician upskilling programme',
    author: 'Marcus Lee',
    createdAt: '2026-07-08T13:20:00Z',
    format: 'PDF',
    sizeKb: 498,
    summary: 'Sample ratio mismatch diagnostics and assignment pipeline audit notes.',
  },
  {
    id: 'rpt-013',
    title: 'Raw segment export – customer groups',
    type: 'Segmentation',
    experiment: 'Digital multi-point inspection',
    author: 'Alex Morgan',
    createdAt: '2026-10-29T17:12:00Z',
    format: 'CSV',
    sizeKb: 92,
    summary: 'Segment-level estimates exported for downstream modelling.',
  },
]
