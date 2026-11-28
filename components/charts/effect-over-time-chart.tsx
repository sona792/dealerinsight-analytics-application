'use client'

import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { axisProps, chartColors, tooltipProps } from './chart-theme'
import { ChartLegend } from './chart-legend'

interface Point {
  day: string
  effect: number
  ciLow: number
  ciHigh: number
}

export function EffectOverTimeChart({ data, unit }: { data: Point[]; unit: string }) {
  const rows = data.map((d) => ({ ...d, band: [d.ciLow, d.ciHigh] as [number, number] }))
  return (
    <figure className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { label: 'Cumulative effect', color: chartColors.treatment, variant: 'line' },
          { label: '95% confidence interval', color: chartColors.treatment, variant: 'area' },
        ]}
      />
      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            <XAxis dataKey="day" {...axisProps} />
            <YAxis {...axisProps} />
            <ReferenceLine y={0} stroke="var(--foreground)" strokeOpacity={0.4} strokeDasharray="4 4" />
            <Tooltip
              {...tooltipProps}
              formatter={(value, name) =>
                Array.isArray(value) ? [`${value[0]} to ${value[1]} ${unit}`, '95% CI'] : [`${value} ${unit}`, String(name)]
              }
            />
            <Area dataKey="band" stroke="none" fill={chartColors.treatment} fillOpacity={0.14} isAnimationActive={false} />
            <Line dataKey="effect" name="Effect" stroke={chartColors.treatment} strokeWidth={2.25} dot={{ r: 3, fill: 'var(--card)', strokeWidth: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">Cumulative treatment effect by week with a confidence band.</figcaption>
    </figure>
  )
}
