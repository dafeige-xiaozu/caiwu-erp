'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { ReceiptRecord } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<ReceiptRecord>[] = [
  {
    accessorKey: 'receiptNumber',
    header: '收款单号',
  },
  {
    accessorKey: 'customerName',
    header: '客户名称',
  },
  {
    accessorKey: 'amount',
    header: '收款金额',
    cell: ({ row }) => <AmountDisplay value={row.original.amount} />,
  },
  {
    accessorKey: 'paymentMethod',
    header: '收款方式',
  },
  {
    accessorKey: 'receiptDate',
    header: '收款日期',
    cell: ({ row }) => formatDate(row.original.receiptDate),
  },
  {
    accessorKey: 'createdBy',
    header: '经办人',
  },
]

export default function ReceiptsPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<ReceiptRecord>('receiptRecords'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="收款单管理" description="管理客户收款记录">
        <Button asChild>
          <Link href="/receivable-payable/receipts/new">
            <Plus className="mr-2 h-4 w-4" />
            新增收款单
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="customerName"
          searchPlaceholder="搜索客户名称..."
        />
      )}
    </div>
  )
}
