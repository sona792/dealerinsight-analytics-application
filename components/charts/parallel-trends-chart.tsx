'use client'

import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { DidPeriodPoint } from '@/lib/types'
import { axisProps, chartColors, tooltipProps } from './chart-theme'
import { ChartLegend } from './chart-legend'

export function ParallelTrendsChart({ data, unit }: { data: DidPeriodPoint[]; unit: string }) {
  const firstPost = data.find((d) => d.phase === 'post')?.period
  const last = data[data.length - 1]?.period

  return (
    <figure className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { label: 'Treatment regions', color: chartColors.treatment, variant: 'line' },
          { label: 'Control regions', color: chartColors.control, variant: 'line' },
          { label: 'Post-intervention', color: 'var(--muted-foreground)', variant: 'area' },
        ]}
      />
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 16, right: 12, bottom: 0, left: -16 }}>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            {firstPost && last && <ReferenceArea x1={firstPost} x2={last} fill="var(--muted-foreground)" fillOpacity={0.07} />}
            {firstPost && (
              <ReferenceLine
                x={firstPost}
                stroke="var(--foreground)"
                strokeOpacity={0.5}
                strokeDasharray="4 4"
                label={{ value: 'Intervention', position: 'insideTopLeft', fill: 'var(--muted-foreground)', fontSize: 11, dy: -14 }}
              />
            )}
            <XAxis dataKey="period" {...axisProps} />
            <YAxis {...axisProps} domain={['dataMin - 0.3', 'dataMax + 0.3']} tickFormatter={(v: number) => v.toFixed(1)} />
            <Tooltip {...tooltipProps} formatter={(value, name) => [`${value} ${unit}`, String(name)]} />
            <Line type="monotone" dataKey="treatment" name="Treatment" stroke={chartColors.treatment} strokeWidth={2.25} dot={{ r: 3, fill: 'var(--card)', strokeWidth: 2 }} />
            <Line type="monotone" dataKey="control" name="Control" stroke={chartColors.control} strokeWidth={2.25} dot={{ r: 3, fill: 'var(--card)', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">
        Outcome over time for treatment and control regions, with the post-intervention period shaded.
      </figcaption>
    </figure>
  )
}
