'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, billStatusConfig } from '@/components/shared/status-badge'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { PayableBill } from '@/types'
import { formatDate } from '@/lib/format'
import { Eye } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<PayableBill>[] = [
  {
    accessorKey: 'billNumber',
    header: '单号',
  },
  {
    accessorKey: 'supplierName',
    header: '供应商名称',
  },
  {
    accessorKey: 'amount',
    header: '金额',
    cell: ({ row }) => <AmountDisplay value={row.original.amount} />,
  },
  {
    accessorKey: 'paidAmount',
    header: '已付金额',
    cell: ({ row }) => <AmountDisplay value={row.original.paidAmount} />,
  },
  {
    accessorKey: 'remainingAmount',
    header: '剩余金额',
    cell: ({ row }) => <AmountDisplay value={row.original.remainingAmount} />,
  },
  {
    accessorKey: 'billDate',
    header: '单据日期',
    cell: ({ row }) => formatDate(row.original.billDate),
  },
  {
    accessorKey: 'dueDate',
    header: '到期日',
    cell: ({ row }) => formatDate(row.original.dueDate),
  },
  {
    accessorKey: 'status',
    header: '状态',
    cell: ({ row }) => (
      <StatusBadge status={row.original.status} configMap={billStatusConfig} />
    ),
  },
  {
    id: 'actions',
    header: '操作',
    cell: ({ row }) => (
      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
        <Link href={`/receivable-payable/payables/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  },
]

export default function PayablesPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<PayableBill>('payableBills'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="应付单管理" description="管理供应商应付账款单据" />

      {isLoading ? (
        <TableSkeleton rows={5} columns={8} />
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
