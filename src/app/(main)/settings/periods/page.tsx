'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { formatDateTime } from '@/lib/format'

interface AccountingPeriod {
  id: string
  year: number
  month: number
  name: string
  isClosed: boolean
  closedAt?: string
}

const columns: ColumnDef<AccountingPeriod>[] = [
  {
    accessorKey: 'year',
    header: '年度',
  },
  {
    accessorKey: 'month',
    header: '月份',
    cell: ({ row }) => `${row.original.month}月`,
  },
  {
    accessorKey: 'name',
    header: '名称',
  },
  {
    accessorKey: 'isClosed',
    header: '结账状态',
    cell: ({ row }) =>
      row.original.isClosed ? (
        <Badge variant="default">已结账</Badge>
      ) : (
        <Badge variant="outline">未结账</Badge>
      ),
  },
  {
    accessorKey: 'closedAt',
    header: '结账日期',
    cell: ({ row }) =>
      row.original.closedAt ? formatDateTime(row.original.closedAt) : '--',
  },
]

export default function PeriodsPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<AccountingPeriod>('accountingPeriods'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="会计期间" description="查看和管理会计期间" />

      {isLoading ? (
        <TableSkeleton rows={5} columns={5} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="name"
          searchPlaceholder="搜索期间名称..."
        />
      )}
    </div>
  )
}
