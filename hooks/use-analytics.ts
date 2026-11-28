'use client'

import useSWR from 'swr'
import { api } from '@/lib/api/client'
import type { SegmentDimension } from '@/lib/types'

const options = { revalidateOnFocus: false }

export const useDashboardSummary = () => useSWR('dashboard/summary', api.getDashboardSummary, options)

export const useDatasets = () => useSWR('datasets', api.listDatasets, options)

export const useAbExperiments = () => useSWR('ab/experiments', api.listAbExperiments, options)

export const useAbResult = (experimentId: string | null) =>
  useSWR(experimentId ? ['ab/result', experimentId] : null, ([, id]) => api.getAbResult(id), options)

export const useCausalResult = () => useSWR('causal/did', api.getCausalResult, options)

export const useSegmentation = (dimension: SegmentDimension) =>
  useSWR(['segmentation', dimension], ([, d]) => api.getSegmentation(d), options)

export const useReports = () => useSWR('reports', api.listReports, options)
