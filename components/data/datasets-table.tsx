import type { UploadedDataset } from '@/lib/types'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ProcessingStatusBadge, QualityStatusBadge } from '@/components/shared/status-maps'
import { formatBytes, formatDateTime, formatNumber } from '@/lib/format'
import { CATEGORIES } from './upload-panel'

export function DatasetsTable({ datasets }: { datasets: UploadedDataset[] }) {
  return (
    <div className="-mx-5 overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-5">File</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Uploaded</TableHead>
            <TableHead className="text-right">Rows</TableHead>
            <TableHead className="text-right">Size</TableHead>
            <TableHead>Processing</TableHead>
            <TableHead className="pr-5">Quality</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {datasets.map((d) => (
            <TableRow key={d.id}>
              <TableCell className="max-w-64 truncate pl-5 font-mono text-xs" title={d.fileName}>
                {d.fileName}
              </TableCell>
              <TableCell className="text-sm whitespace-nowrap">
                {CATEGORIES.find((c) => c.id === d.category)?.label ?? d.category}
              </TableCell>
              <TableCell className="text-xs whitespace-nowrap text-muted-foreground">{formatDateTime(d.uploadedAt)}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">
                {d.rowCount === null ? <span className="text-muted-foreground">—</span> : formatNumber(d.rowCount)}
              </TableCell>
              <TableCell className="text-right font-mono text-xs text-muted-foreground tabular-nums">{formatBytes(d.sizeBytes)}</TableCell>
              <TableCell>
                <ProcessingStatusBadge status={d.processingStatus} />
              </TableCell>
              <TableCell className="pr-5">
                <QualityStatusBadge status={d.qualityStatus} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
