'use client'

import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { MonthlyTrendPoint } from '@/lib/types'
import { axisProps, chartColors, tooltipProps } from './chart-theme'
import { ChartLegend } from './chart-legend'

export function TrendChart({ data }: { data: MonthlyTrendPoint[] }) {
  return (
    <figure className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { label: 'Service visits', color: 'var(--chart-5)' },
          { label: 'Revenue / visit ($)', color: chartColors.treatment, variant: 'line' },
        ]}
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: -8, bottom: 0, left: -8 }}>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            <XAxis dataKey="month" {...axisProps} />
            <YAxis yAxisId="visits" {...axisProps} tickFormatter={(v: number) => `${(v / 1000).toFixed(1)}k`} />
            <YAxis yAxisId="rev" orientation="right" {...axisProps} domain={['dataMin - 10', 'dataMax + 5']} tickFormatter={(v: number) => `$${v}`} />
            <Tooltip {...tooltipProps} />
            <Bar yAxisId="visits" dataKey="serviceVisits" name="Service visits" fill="var(--chart-5)" fillOpacity={0.55} radius={[4, 4, 0, 0]} maxBarSize={32} />
            <Line
              yAxisId="rev"
              type="monotone"
              dataKey="revenuePerVisit"
              name="Revenue / visit ($)"
              stroke={chartColors.treatment}
              strokeWidth={2.25}
              dot={{ r: 3, fill: 'var(--card)', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">Monthly service visits and average service revenue per visit.</figcaption>
    </figure>
  )
}
