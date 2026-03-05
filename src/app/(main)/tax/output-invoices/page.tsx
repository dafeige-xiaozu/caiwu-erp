'use client'

import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, invoiceStatusConfig } from '@/components/shared/status-badge'
import { ConfirmDialog } from '@/components/shared/confirm-dialog'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { OutputInvoice, InvoiceTypeLabels, InvoiceStatus } from '@/types'
import { formatDate } from '@/lib/format'
import { Plus, Eye, Ban } from 'lucide-react'
import Link from 'next/link'

export default function OutputInvoicesPage() {
  const [voidDialogOpen, setVoidDialogOpen] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<OutputInvoice | null>(null)

  const { data, isLoading, refetch } = useMockQuery(
    () => db.getAll<OutputInvoice>('outputInvoices'),
    []
  )

  const handleVoid = async () => {
    if (!selectedInvoice) return
    await db.update('outputInvoices', selectedInvoice.id, { status: InvoiceStatus.VOIDED })
    setVoidDialogOpen(false)
    setSelectedInvoice(null)
    refetch()
  }

  const columns: ColumnDef<OutputInvoice>[] = [
    {
      accessorKey: 'invoiceNumber',
      header: '发票号码',
    },
    {
      accessorKey: 'invoiceCode',
      header: '发票代码',
    },
    {
      accessorKey: 'type',
      header: '类型',
      cell: ({ row }) => InvoiceTypeLabels[row.original.type],
    },
    {
      accessorKey: 'buyerName',
      header: '购方名称',
    },
    {
      accessorKey: 'amount',
      header: '金额',
      cell: ({ row }) => <AmountDisplay value={row.original.amount} />,
    },
    {
      accessorKey: 'taxAmount',
      header: '税额',
      cell: ({ row }) => <AmountDisplay value={row.original.taxAmount} />,
    },
    {
      accessorKey: 'totalAmount',
      header: '价税合计',
      cell: ({ row }) => <AmountDisplay value={row.original.totalAmount} />,
    },
    {
      accessorKey: 'invoiceDate',
      header: '开票日期',
      cell: ({ row }) => formatDate(row.original.invoiceDate),
    },
    {
      accessorKey: 'status',
      header: '状态',
      cell: ({ row }) => (
        <StatusBadge status={row.original.status} configMap={invoiceStatusConfig} />
      ),
    },
    {
      id: 'actions',
      header: '操作',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
            <Link href={`/tax/output-invoices/${row.original.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          {row.original.status === InvoiceStatus.NORMAL && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive"
              onClick={() => {
                setSelectedInvoice(row.original)
                setVoidDialogOpen(true)
              }}
            >
              <Ban className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="销项发票" description="管理销项发票的开具与查询">
        <Button asChild>
          <Link href="/tax/output-invoices/new">
            <Plus className="mr-2 h-4 w-4" />
            开具发票
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={9} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="buyerName"
          searchPlaceholder="搜索购方名称..."
        />
      )}

      <ConfirmDialog
        open={voidDialogOpen}
        onOpenChange={setVoidDialogOpen}
        title="作废发票"
        description={`确认作废发票 ${selectedInvoice?.invoiceNumber}？此操作不可撤销。`}
        confirmText="确认作废"
        onConfirm={handleVoid}
        destructive
      />
    </div>
  )
}
