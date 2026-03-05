'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { OutboundRecord } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<OutboundRecord>[] = [
  {
    accessorKey: 'outboundNumber',
    header: '出库单号',
  },
  {
    accessorKey: 'relatedOrderNumber',
    header: '关联销售单',
  },
  {
    accessorKey: 'customerName',
    header: '客户',
  },
  {
    accessorKey: 'warehouseName',
    header: '仓库',
  },
  {
    accessorKey: 'outboundDate',
    header: '出库日期',
    cell: ({ row }) => formatDate(row.original.outboundDate),
  },
  {
    accessorKey: 'totalAmount',
    header: '金额',
    cell: ({ row }) => <AmountDisplay value={row.original.totalAmount} />,
  },
]

export default function SalesOutboundPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<OutboundRecord>('outboundRecords'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="销售出库" description="管理销售出库单据">
        <Button asChild>
          <Link href="/inventory/sales-outbound/new">
            <Plus className="mr-2 h-4 w-4" />
            新增出库单
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="outboundNumber"
          searchPlaceholder="搜索出库单号..."
        />
      )}
    </div>
  )
}
