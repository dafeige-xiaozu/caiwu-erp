'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { InboundRecord } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<InboundRecord>[] = [
  {
    accessorKey: 'inboundNumber',
    header: '入库单号',
  },
  {
    accessorKey: 'relatedOrderNumber',
    header: '关联采购单',
  },
  {
    accessorKey: 'supplierName',
    header: '供应商',
  },
  {
    accessorKey: 'warehouseName',
    header: '仓库',
  },
  {
    accessorKey: 'inboundDate',
    header: '入库日期',
    cell: ({ row }) => formatDate(row.original.inboundDate),
  },
  {
    accessorKey: 'totalAmount',
    header: '金额',
    cell: ({ row }) => <AmountDisplay value={row.original.totalAmount} />,
  },
]

export default function PurchaseInboundPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<InboundRecord>('inboundRecords'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="采购入库" description="管理采购入库单据">
        <Button asChild>
          <Link href="/inventory/purchase-inbound/new">
            <Plus className="mr-2 h-4 w-4" />
            新增入库单
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="inboundNumber"
          searchPlaceholder="搜索入库单号..."
        />
      )}
    </div>
  )
}
