'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, paymentRequestStatusConfig } from '@/components/shared/status-badge'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { PaymentRequest } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus, Eye } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<PaymentRequest>[] = [
  {
    accessorKey: 'requestNumber',
    header: '申请单号',
  },
  {
    accessorKey: 'supplierName',
    header: '供应商',
  },
  {
    accessorKey: 'amount',
    header: '金额',
    cell: ({ row }) => <AmountDisplay value={row.original.amount} />,
  },
  {
    accessorKey: 'reason',
    header: '原因',
  },
  {
    accessorKey: 'status',
    header: '状态',
    cell: ({ row }) => (
      <StatusBadge status={row.original.status} configMap={paymentRequestStatusConfig} />
    ),
  },
  {
    accessorKey: 'requestDate',
    header: '申请日期',
    cell: ({ row }) => formatDate(row.original.requestDate),
  },
  {
    id: 'actions',
    header: '操作',
    cell: ({ row }) => (
      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
        <Link href={`/receivable-payable/payment-requests/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  },
]

export default function PaymentRequestsPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<PaymentRequest>('paymentRequests'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="付款申请" description="管理供应商付款申请">
        <Button asChild>
          <Link href="/receivable-payable/payment-requests/new">
            <Plus className="mr-2 h-4 w-4" />
            新增付款申请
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
          searchPlaceholder="搜索供应商..."
        />
      )}
    </div>
  )
}
