'use client'

import { useRef, useState } from 'react'
import { CarFront, ClipboardList, FileSpreadsheet, FlaskConical, History, ShieldCheck, UploadCloud } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { DatasetCategory } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

export const CATEGORIES: { id: DatasetCategory; label: string; description: string; icon: LucideIcon }[] = [
  { id: 'vehicle-sales', label: 'Vehicle sales', description: 'Unit sales, model, price, dealership', icon: CarFront },
  { id: 'service-job-cards', label: 'Service job cards', description: 'Visits, labour, parts, technician', icon: ClipboardList },
  { id: 'warranty-claims', label: 'Warranty claims', description: 'Claims, failure codes, approvals', icon: ShieldCheck },
  { id: 'experiment-data', label: 'Experiment data', description: 'Assignment and outcome records', icon: FlaskConical },
  { id: 'historical-dealership', label: 'Historical dealership', description: 'Multi-year performance baselines', icon: History },
]

const ACCEPTED = '.csv,.xlsx,.xls,.parquet'
const MAX_BYTES = 200 * 1024 * 1024

interface UploadPanelProps {
  onUpload: (category: DatasetCategory, file: File) => Promise<void>
}

export function UploadPanel({ onUpload }: UploadPanelProps) {
  const [category, setCategory] = useState<DatasetCategory>('service-job-cards')
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFiles(files: FileList | null) {
    const file = files?.[0]
    if (!file) return
    const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
    if (!['csv', 'xlsx', 'xls', 'parquet'].includes(ext)) {
      setMessage({ tone: 'error', text: 'Unsupported file type. Upload CSV, Excel or Parquet files.' })
      return
    }
    if (file.size > MAX_BYTES) {
      setMessage({ tone: 'error', text: 'File exceeds the 200 MB limit.' })
      return
    }
    setUploading(true)
    setMessage(null)
    try {
      await onUpload(category, file)
      setMessage({ tone: 'ok', text: `${file.name} queued for processing and validation.` })
    } catch (e) {
      setMessage({ tone: 'error', text: e instanceof Error ? e.message : 'Upload failed.' })
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Dataset type</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((c) => {
            const Icon = c.icon
            const selected = c.id === category
            return (
              <label
                key={c.id}
                className={cn(
                  'flex cursor-pointer flex-col gap-2 rounded-lg border p-3 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/30',
                  selected ? 'border-primary bg-accent/60' : 'hover:bg-muted/60',
                )}
              >
                <input
                  type="radio"
                  name="dataset-category"
                  value={c.id}
                  checked={selected}
                  onChange={() => setCategory(c.id)}
                  className="sr-only"
                />
                <Icon className={cn('size-4', selected ? 'text-primary' : 'text-muted-foreground')} aria-hidden="true" />
                <span className="text-sm font-medium">{c.label}</span>
                <span className="text-xs text-muted-foreground">{c.description}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          handleFiles(e.dataTransfer.files)
        }}
        className={cn(
          'flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors',
          dragging ? 'border-primary bg-accent/50' : 'border-border bg-muted/30',
        )}
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-card text-primary shadow-xs ring-1 ring-border">
          {uploading ? <Spinner className="size-5" /> : <UploadCloud className="size-5" aria-hidden="true" />}
        </span>
        <div>
          <p className="text-sm font-medium">Drag and drop a file, or browse</p>
          <p className="mt-1 text-xs text-muted-foreground">CSV, XLSX or Parquet · up to 200 MB</p>
        </div>
        <input
          ref={inputRef}
          id="dataset-file"
          type="file"
          accept={ACCEPTED}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
          disabled={uploading}
        />
        <Button size="sm" variant="outline" disabled={uploading} onClick={() => inputRef.current?.click()}>
          <FileSpreadsheet data-icon="inline-start" />
          {uploading ? 'Uploading…' : 'Choose file'}
        </Button>
      </div>

      {message && (
        <p
          role={message.tone === 'error' ? 'alert' : 'status'}
          className={cn('text-sm', message.tone === 'error' ? 'text-destructive' : 'text-[oklch(0.42_0.1_160)]')}
        >
          {message.text}
        </p>
      )}
    </div>
  )
}
