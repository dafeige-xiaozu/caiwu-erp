'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { StatusBadge, orderStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { SalesOrder } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus, Eye } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<SalesOrder>[] = [
  {
    accessorKey: 'orderNumber',
    header: '订单号',
  },
  {
    accessorKey: 'customerName',
    header: '客户',
  },
  {
    accessorKey: 'grandTotal',
    header: '总金额（含税）',
    cell: ({ row }) => <AmountDisplay value={row.original.grandTotal} />,
  },
  {
    accessorKey: 'status',
    header: '状态',
    cell: ({ row }) => (
      <StatusBadge status={row.original.status} configMap={orderStatusConfig} />
    ),
  },
  {
    accessorKey: 'orderDate',
    header: '订单日期',
    cell: ({ row }) => formatDate(row.original.orderDate),
  },
  {
    accessorKey: 'expectedDate',
    header: '预计发货',
    cell: ({ row }) => formatDate(row.original.expectedDate),
  },
  {
    id: 'actions',
    header: '操作',
    cell: ({ row }) => (
      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
        <Link href={`/inventory/sales-orders/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  },
]

export default function SalesOrdersPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<SalesOrder>('salesOrders'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="销售订单" description="管理销售订单信息">
        <Button asChild>
          <Link href="/inventory/sales-orders/new">
            <Plus className="mr-2 h-4 w-4" />
            新增销售订单
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="orderNumber"
          searchPlaceholder="搜索订单号..."
        />
      )}
    </div>
  )
}
