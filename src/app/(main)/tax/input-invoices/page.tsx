'use client'

import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, invoiceStatusConfig, certificationStatusConfig } from '@/components/shared/status-badge'
import { ConfirmDialog } from '@/components/shared/confirm-dialog'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { InputInvoice, InvoiceTypeLabels, CertificationStatus } from '@/types'
import { formatDate } from '@/lib/format'
import { Eye, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function InputInvoicesPage() {
  const [certifyDialogOpen, setCertifyDialogOpen] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<InputInvoice | null>(null)

  const { data, isLoading, refetch } = useMockQuery(
    () => db.getAll<InputInvoice>('inputInvoices'),
    []
  )

  const handleCertify = async () => {
    if (!selectedInvoice) return
    await db.update('inputInvoices', selectedInvoice.id, {
      certificationStatus: CertificationStatus.CERTIFIED,
      certifiedDate: new Date().toISOString().split('T')[0],
    })
    setCertifyDialogOpen(false)
    setSelectedInvoice(null)
    refetch()
  }

  const columns: ColumnDef<InputInvoice>[] = [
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
      accessorKey: 'sellerName',
      header: '销方名称',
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
      header: '发票状态',
      cell: ({ row }) => (
        <StatusBadge status={row.original.status} configMap={invoiceStatusConfig} />
      ),
    },
    {
      accessorKey: 'certificationStatus',
      header: '认证状态',
      cell: ({ row }) => (
        <StatusBadge status={row.original.certificationStatus} configMap={certificationStatusConfig} />
      ),
    },
    {
      id: 'actions',
      header: '操作',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
            <Link href={`/tax/input-invoices/${row.original.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          {row.original.certificationStatus === CertificationStatus.UNCERTIFIED && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-green-600"
              onClick={() => {
                setSelectedInvoice(row.original)
                setCertifyDialogOpen(true)
              }}
            >
              <CheckCircle className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="进项发票" description="管理进项发票的认证与查询" />

      {isLoading ? (
        <TableSkeleton rows={5} columns={10} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="sellerName"
          searchPlaceholder="搜索销方名称..."
        />
      )}

      <ConfirmDialog
        open={certifyDialogOpen}
        onOpenChange={setCertifyDialogOpen}
        title="认证发票"
        description={`确认认证发票 ${selectedInvoice?.invoiceNumber}？`}
        confirmText="确认认证"
        onConfirm={handleCertify}
      />
    </div>
  )
}
