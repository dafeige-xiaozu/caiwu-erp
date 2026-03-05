'use client'

import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { StockRecord } from '@/types'
import { formatDate } from '@/lib/format'

const SIMULATED_TODAY = '2026-01-25'

interface ExpiryRecord extends StockRecord {
  remainingDays: number
  warningLevel: 'red' | 'orange' | 'yellow'
}

function getWarningLevel(days: number): 'red' | 'orange' | 'yellow' | null {
  if (days <= 7) return 'red'
  if (days <= 15) return 'orange'
  if (days <= 30) return 'yellow'
  return null
}

function getWarningLabel(level: 'red' | 'orange' | 'yellow'): string {
  switch (level) {
    case 'red': return '紧急'
    case 'orange': return '警告'
    case 'yellow': return '提醒'
  }
}

function getWarningVariant(level: 'red' | 'orange' | 'yellow'): 'destructive' | 'default' | 'secondary' {
  switch (level) {
    case 'red': return 'destructive'
    case 'orange': return 'default'
    case 'yellow': return 'secondary'
  }
}

const columns: ColumnDef<ExpiryRecord>[] = [
  {
    accessorKey: 'materialName',
    header: '物料名称',
  },
  {
    accessorKey: 'batchNumber',
    header: '批次号',
  },
  {
    accessorKey: 'warehouseName',
    header: '仓库',
  },
  {
    accessorKey: 'quantity',
    header: '数量',
  },
  {
    accessorKey: 'productionDate',
    header: '生产日期',
    cell: ({ row }) => formatDate(row.original.productionDate),
  },
  {
    accessorKey: 'expiryDate',
    header: '有效期',
    cell: ({ row }) => formatDate(row.original.expiryDate),
  },
  {
    accessorKey: 'remainingDays',
    header: '剩余天数',
    cell: ({ row }) => {
      const days = row.original.remainingDays
      return (
        <span className={
          days <= 7 ? 'font-medium text-destructive' :
          days <= 15 ? 'font-medium text-orange-600' :
          'font-medium text-yellow-600'
        }>
          {days <= 0 ? '已过期' : `${days}天`}
        </span>
      )
    },
  },
  {
    accessorKey: 'warningLevel',
    header: '预警级别',
    cell: ({ row }) => (
      <Badge variant={getWarningVariant(row.original.warningLevel)}>
        {getWarningLabel(row.original.warningLevel)}
      </Badge>
    ),
  },
]

export default function ExpiryWarningPage() {
  const { data: stockData, isLoading } = useMockQuery(
    () => db.getAll<StockRecord>('stockRecords', undefined, { page: 1, pageSize: 1000 }),
    []
  )

  const expiryRecords = useMemo(() => {
    const records = stockData?.data ?? []
    const today = new Date(SIMULATED_TODAY)
    const result: ExpiryRecord[] = []

    for (const record of records) {
      const expiryDate = new Date(record.expiryDate)
      const diffMs = expiryDate.getTime() - today.getTime()
      const remainingDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
      const level = getWarningLevel(remainingDays)
      if (level) {
        result.push({
          ...record,
          remainingDays,
          warningLevel: level,
        })
      }
    }

    result.sort((a, b) => a.remainingDays - b.remainingDays)
    return result
  }, [stockData])

  const redCount = expiryRecords.filter(r => r.warningLevel === 'red').length
  const orangeCount = expiryRecords.filter(r => r.warningLevel === 'orange').length
  const yellowCount = expiryRecords.filter(r => r.warningLevel === 'yellow').length

  return (
    <div className="space-y-6">
      <PageHeader
        title="效期预警"
        description={`当前模拟日期：${SIMULATED_TODAY}，展示30天内即将过期的库存`}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border bg-red-50 p-4 dark:bg-red-950/20">
          <div className="text-sm text-muted-foreground">7天内到期（紧急）</div>
          <div className="text-2xl font-bold text-destructive">{redCount}</div>
        </div>
        <div className="rounded-lg border bg-orange-50 p-4 dark:bg-orange-950/20">
          <div className="text-sm text-muted-foreground">15天内到期（警告）</div>
          <div className="text-2xl font-bold text-orange-600">{orangeCount}</div>
        </div>
        <div className="rounded-lg border bg-yellow-50 p-4 dark:bg-yellow-950/20">
          <div className="text-sm text-muted-foreground">30天内到期（提醒）</div>
          <div className="text-2xl font-bold text-yellow-600">{yellowCount}</div>
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={5} columns={7} />
      ) : (
        <DataTable
          columns={columns}
          data={expiryRecords}
          searchKey="materialName"
          searchPlaceholder="搜索物料名称..."
        />
      )}
    </div>
  )
}
