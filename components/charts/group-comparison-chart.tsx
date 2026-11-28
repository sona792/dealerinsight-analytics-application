'use client'

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { GroupComparisonPoint } from '@/lib/types'
import { axisProps, chartColors, tooltipProps } from './chart-theme'
import { ChartLegend } from './chart-legend'

export function GroupComparisonChart({ data }: { data: GroupComparisonPoint[] }) {
  return (
    <figure className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { label: 'Treatment', color: chartColors.treatment },
          { label: 'Control', color: chartColors.control },
        ]}
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -16 }} barGap={4}>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            <XAxis dataKey="metric" {...axisProps} interval={0} fontSize={11} />
            <YAxis {...axisProps} />
            <Tooltip
              {...tooltipProps}
              formatter={(value, name, item) => [`${value} ${(item.payload as GroupComparisonPoint).unit}`, String(name)]}
            />
            <Bar dataKey="treatment" name="Treatment" fill={chartColors.treatment} radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="control" name="Control" fill={chartColors.control} radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">
        Bar chart comparing treatment and control group values for {data.map((d) => d.metric).join(', ')}.
      </figcaption>
    </figure>
  )
}
