'use client'

import { useState } from 'react'
import { Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Spinner } from '@/components/ui/spinner'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { NativeSelect } from '@/components/shared/native-select'
import { api } from '@/lib/api/client'
import { DEMO_DEALERSHIPS, DEMO_METRICS } from '@/lib/demo/fixtures'
import type { ApiEnvelope, PowerAnalysisResult } from '@/lib/types'
import { DealerAssignment, type Assignment } from './dealer-assignment'
import { MetricChecklist } from './metric-checklist'
import { PowerResult } from './power-result'

export function ExperimentDesignView() {
  const [name, setName] = useState('')
  const [hypothesis, setHypothesis] = useState('')
  const [assignment, setAssignment] = useState<Record<string, Assignment>>({})
  const [primaryMetric, setPrimaryMetric] = useState<string>(DEMO_METRICS[0])
  const [secondary, setSecondary] = useState<string[]>([])
  const [guardrails, setGuardrails] = useState<string[]>(['Customer satisfaction (CSAT)'])
  const [alpha, setAlpha] = useState('0.05')
  const [power, setPower] = useState('0.8')
  const [mde, setMde] = useState('5')
  const [running, setRunning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ApiEnvelope<PowerAnalysisResult> | null>(null)

  const treatmentGroup = DEMO_DEALERSHIPS.filter((d) => assignment[d] === 'treatment')
  const controlGroup = DEMO_DEALERSHIPS.filter((d) => assignment[d] === 'control')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const a = Number(alpha)
    const p = Number(power)
    const m = Number(mde)
    if (!name.trim()) return setError('Give the experiment a name.')
    if (treatmentGroup.length === 0 || controlGroup.length === 0)
      return setError('Assign at least one dealership to both treatment and control.')
    if (!(a > 0 && a < 0.5)) return setError('Significance level must be between 0 and 0.5.')
    if (!(p > 0.5 && p < 1)) return setError('Power must be between 0.5 and 1.')
    if (!(m > 0 && m <= 100)) return setError('Minimum detectable effect must be between 0 and 100%.')

    setError(null)
    setRunning(true)
    try {
      const res = await api.runPowerAnalysis({
        name: name.trim(),
        hypothesis: hypothesis.trim(),
        treatmentGroup,
        controlGroup,
        primaryMetric,
        secondaryMetrics: secondary,
        guardrailMetrics: guardrails,
        alpha: a,
        power: p,
        mdePct: m,
      })
      setResult(res)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Power analysis failed.')
    } finally {
      setRunning(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Experiment design"
        description="Define the hypothesis, assign dealerships to groups, choose metrics and size the test with a power analysis."
      />

      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[1fr_22rem]" noValidate>
        <div className="flex flex-col gap-6">
          <SectionCard title="Experiment" description="What are you testing and why?">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="exp-name">Experiment name</Label>
                <Input
                  id="exp-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Video health-check messaging"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="exp-hypothesis">Hypothesis</Label>
                <Textarea
                  id="exp-hypothesis"
                  value={hypothesis}
                  onChange={(e) => setHypothesis(e.target.value)}
                  rows={3}
                  placeholder="Sending customers a video of the inspection will increase parts attach rate by at least 5%, without reducing CSAT."
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Group assignment" description="Allocate dealerships to treatment and control.">
            <DealerAssignment dealers={DEMO_DEALERSHIPS} value={assignment} onChange={setAssignment} />
          </SectionCard>

          <SectionCard title="Metrics" description="Primary metric drives the decision; guardrails must not degrade.">
            <div className="flex flex-col gap-5">
              <div className="flex max-w-sm flex-col gap-2">
                <Label htmlFor="primary-metric">Primary metric</Label>
                <NativeSelect
                  id="primary-metric"
                  value={primaryMetric}
                  onChange={(e) => {
                    setPrimaryMetric(e.target.value)
                    setSecondary((s) => s.filter((x) => x !== e.target.value))
                    setGuardrails((g) => g.filter((x) => x !== e.target.value))
                  }}
                >
                  {DEMO_METRICS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </NativeSelect>
              </div>
              <MetricChecklist
                legend="Secondary metrics"
                hint="Tracked for insight, not used for the ship decision."
                metrics={DEMO_METRICS}
                selected={secondary}
                disabled={[primaryMetric, ...guardrails]}
                onChange={setSecondary}
              />
              <MetricChecklist
                legend="Guardrail metrics"
                hint="The experiment is stopped if these move in the wrong direction."
                metrics={DEMO_METRICS}
                selected={guardrails}
                disabled={[primaryMetric, ...secondary]}
                onChange={setGuardrails}
              />
            </div>
          </SectionCard>
        </div>

        <div className="flex flex-col gap-6 xl:sticky xl:top-20 xl:self-start">
          <SectionCard title="Power analysis" description="Sample size is computed by the analysis backend.">
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="alpha">Alpha (α)</Label>
                  <Input id="alpha" inputMode="decimal" value={alpha} onChange={(e) => setAlpha(e.target.value)} className="font-mono" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="power">Power</Label>
                  <Input id="power" inputMode="decimal" value={power} onChange={(e) => setPower(e.target.value)} className="font-mono" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="mde">MDE %</Label>
                  <Input id="mde" inputMode="decimal" value={mde} onChange={(e) => setMde(e.target.value)} className="font-mono" />
                </div>
              </div>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <Button type="submit" disabled={running}>
                {running ? <Spinner data-icon="inline-start" /> : <Calculator data-icon="inline-start" />}
                {running ? 'Running…' : 'Run power analysis'}
              </Button>
            </div>
          </SectionCard>
          <SectionCard title="Result">
            <PowerResult result={result} />
          </SectionCard>
        </div>
      </form>
    </>
  )
}
