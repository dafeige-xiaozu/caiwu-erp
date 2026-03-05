'use client'

import { use } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, billStatusConfig } from '@/components/shared/status-badge'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { ReceivableBill, ReceiptRecord } from '@/types'
import { formatDate, formatAmount } from '@/lib/format'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ColumnDef } from '@tanstack/react-table'

const receiptColumns: ColumnDef<ReceiptRecord>[] = [
  {
    accessorKey: 'receiptNumber',
    header: '收款单号',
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

export default function ReceivableDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: bill, isLoading } = useMockQuery(
    () => db.getById<ReceivableBill>('receivableBills', id),
    [id]
  )

  const { data: receiptsData, isLoading: receiptsLoading } = useMockQuery(
    async () => {
      const allReceipts = await db.getAll<ReceiptRecord>('receiptRecords')
      const related = allReceipts.data.filter(r => r.relatedBillIds.includes(id))
      return { ...allReceipts, data: related }
    },
    [id]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="应收单详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!bill) {
    return (
      <div className="space-y-6">
        <PageHeader title="应收单详情">
          <Button variant="outline" asChild>
            <Link href="/receivable-payable/receivables">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该应收单信息
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="应收单详情" description={bill.billNumber}>
        <Button variant="outline" asChild>
          <Link href="/receivable-payable/receivables">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">单据信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">单号</dt>
                <dd className="font-medium">{bill.billNumber}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">客户名称</dt>
                <dd className="font-medium">
                  <Link
                    href={`/receivable-payable/customers/${bill.customerId}`}
                    className="text-primary hover:underline"
                  >
                    {bill.customerName}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">单据日期</dt>
                <dd className="font-medium">{formatDate(bill.billDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">到期日</dt>
                <dd className="font-medium">{formatDate(bill.dueDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">状态</dt>
                <dd>
                  <StatusBadge status={bill.status} configMap={billStatusConfig} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">创建日期</dt>
                <dd className="font-medium">{formatDate(bill.createdAt)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">金额信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 gap-4 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <dt className="text-muted-foreground">应收金额</dt>
                <dd className="text-lg font-semibold">{formatAmount(bill.amount)}</dd>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <dt className="text-muted-foreground">已收金额</dt>
                <dd className="text-lg font-semibold text-green-600">{formatAmount(bill.receivedAmount)}</dd>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <dt className="text-muted-foreground">剩余金额</dt>
                <dd className="text-lg font-semibold text-orange-600">{formatAmount(bill.remainingAmount)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {bill.remark && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">备注</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{bill.remark}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">关联收款记录</CardTitle>
        </CardHeader>
        <CardContent>
          {receiptsLoading ? (
            <TableSkeleton rows={2} columns={5} />
          ) : (
            <DataTable
              columns={receiptColumns}
              data={receiptsData?.data ?? []}
              searchKey="receiptNumber"
              searchPlaceholder="搜索收款单号..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
