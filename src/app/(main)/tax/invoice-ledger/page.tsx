'use client'

import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, invoiceStatusConfig, certificationStatusConfig } from '@/components/shared/status-badge'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { OutputInvoice, InputInvoice, InvoiceTypeLabels } from '@/types'
import { formatDate, formatAmount } from '@/lib/format'
import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const outputColumns: ColumnDef<OutputInvoice>[] = [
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
      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
        <Link href={`/tax/output-invoices/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  },
]

const inputColumns: ColumnDef<InputInvoice>[] = [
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
      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
        <Link href={`/tax/input-invoices/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  },
]

export default function InvoiceLedgerPage() {
  const [activeTab, setActiveTab] = useState('output')

  const { data: outputData, isLoading: outputLoading } = useMockQuery(
    () => db.getAll<OutputInvoice>('outputInvoices'),
    []
  )

  const { data: inputData, isLoading: inputLoading } = useMockQuery(
    () => db.getAll<InputInvoice>('inputInvoices'),
    []
  )

  const outputInvoices = outputData?.data ?? []
  const inputInvoices = inputData?.data ?? []

  const outputAmountTotal = outputInvoices.reduce((sum, inv) => sum + inv.amount, 0)
  const outputTaxTotal = outputInvoices.reduce((sum, inv) => sum + inv.taxAmount, 0)
  const inputAmountTotal = inputInvoices.reduce((sum, inv) => sum + inv.amount, 0)
  const inputTaxTotal = inputInvoices.reduce((sum, inv) => sum + inv.taxAmount, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="发票台账" description="销项发票和进项发票的汇总台账" />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="output">销项发票</TabsTrigger>
          <TabsTrigger value="input">进项发票</TabsTrigger>
        </TabsList>

        <TabsContent value="output" className="space-y-4">
          {outputLoading ? (
            <TableSkeleton rows={5} columns={9} />
          ) : (
            <>
              <DataTable
                columns={outputColumns}
                data={outputInvoices}
                searchKey="buyerName"
                searchPlaceholder="搜索购方名称..."
              />
              <Card>
                <CardContent className="py-4">
                  <div className="flex items-center justify-end gap-8 text-sm">
                    <div>
                      <span className="text-muted-foreground">金额合计：</span>
                      <span className="font-semibold tabular-nums">¥{formatAmount(outputAmountTotal)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">税额合计：</span>
                      <span className="font-semibold tabular-nums">¥{formatAmount(outputTaxTotal)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        <TabsContent value="input" className="space-y-4">
          {inputLoading ? (
            <TableSkeleton rows={5} columns={10} />
          ) : (
            <>
              <DataTable
                columns={inputColumns}
                data={inputInvoices}
                searchKey="sellerName"
                searchPlaceholder="搜索销方名称..."
              />
              <Card>
                <CardContent className="py-4">
                  <div className="flex items-center justify-end gap-8 text-sm">
                    <div>
                      <span className="text-muted-foreground">金额合计：</span>
                      <span className="font-semibold tabular-nums">¥{formatAmount(inputAmountTotal)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">税额合计：</span>
                      <span className="font-semibold tabular-nums">¥{formatAmount(inputTaxTotal)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
