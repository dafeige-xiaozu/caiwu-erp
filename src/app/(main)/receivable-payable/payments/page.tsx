'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { PaymentRecord } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus, Eye } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<PaymentRecord>[] = [
  {
    accessorKey: 'paymentNumber',
    header: '付款单号',
  },
  {
    accessorKey: 'supplierName',
    header: '供应商名称',
  },
  {
    accessorKey: 'amount',
    header: '付款金额',
    cell: ({ row }) => <AmountDisplay value={row.original.amount} />,
  },
  {
    accessorKey: 'paymentMethod',
    header: '付款方式',
  },
  {
    accessorKey: 'paymentDate',
    header: '付款日期',
    cell: ({ row }) => formatDate(row.original.paymentDate),
  },
  {
    accessorKey: 'createdBy',
    header: '经办人',
  },
  {
    id: 'actions',
    header: '操作',
    cell: ({ row }) => (
      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
        <Link href={`/receivable-payable/payments/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  },
]

export default function PaymentsPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<PaymentRecord>('paymentRecords'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="付款单管理" description="管理供应商付款记录">
        <Button asChild>
          <Link href="/receivable-payable/payments/new">
            <Plus className="mr-2 h-4 w-4" />
            新增付款单
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="supplierName"
          searchPlaceholder="搜索供应商名称..."
        />
      )}
    </div>
  )
}
