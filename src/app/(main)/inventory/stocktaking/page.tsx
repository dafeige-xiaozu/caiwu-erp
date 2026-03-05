'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { StocktakingSheet } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus, Eye } from 'lucide-react'
import Link from 'next/link'

const stocktakingStatusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  draft: { label: '草稿', variant: 'secondary' },
  in_progress: { label: '盘点中', variant: 'outline' },
  completed: { label: '已完成', variant: 'default' },
}

const columns: ColumnDef<StocktakingSheet>[] = [
  {
    accessorKey: 'sheetNumber',
    header: '盘点单号',
  },
  {
    accessorKey: 'warehouseName',
    header: '仓库',
  },
  {
    accessorKey: 'planDate',
    header: '计划日期',
    cell: ({ row }) => formatDate(row.original.planDate),
  },
  {
    accessorKey: 'status',
    header: '状态',
    cell: ({ row }) => {
      const config = stocktakingStatusConfig[row.original.status]
      return config ? (
        <Badge variant={config.variant}>{config.label}</Badge>
      ) : (
        <Badge variant="outline">{row.original.status}</Badge>
      )
    },
  },
  {
    accessorKey: 'createdBy',
    header: '创建人',
  },
  {
    accessorKey: 'createdAt',
    header: '创建时间',
    cell: ({ row }) => formatDate(row.original.createdAt),
  },
  {
    id: 'actions',
    header: '操作',
    cell: ({ row }) => (
      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
        <Link href={`/inventory/stocktaking/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  },
]

export default function StocktakingPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<StocktakingSheet>('stocktakingSheets'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="库存盘点" description="管理库存盘点单据">
        <Button asChild>
          <Link href="/inventory/stocktaking/new">
            <Plus className="mr-2 h-4 w-4" />
            新增盘点单
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="sheetNumber"
          searchPlaceholder="搜索盘点单号..."
        />
      )}
    </div>
  )
}
