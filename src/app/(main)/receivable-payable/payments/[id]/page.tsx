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
import { PaymentRecord, PayableBill } from '@/types'
import { formatDate, formatAmount, formatDateTime } from '@/lib/format'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ColumnDef } from '@tanstack/react-table'

const billColumns: ColumnDef<PayableBill>[] = [
  {
    accessorKey: 'billNumber',
    header: '单号',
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
    accessorKey: 'remainingAmount',
    header: '剩余金额',
    cell: ({ row }) => <AmountDisplay value={row.original.remainingAmount} />,
  },
  {
    accessorKey: 'status',
    header: '状态',
    cell: ({ row }) => (
      <StatusBadge status={row.original.status} configMap={billStatusConfig} />
    ),
  },
]

export default function PaymentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: payment, isLoading } = useMockQuery(
    () => db.getById<PaymentRecord>('paymentRecords', id),
    [id]
  )

  const { data: billsData, isLoading: billsLoading } = useMockQuery(
    async () => {
      if (!payment) return { data: [], total: 0, page: 1, pageSize: 100, totalPages: 0 }
      const allBills = await db.getAll<PayableBill>('payableBills')
      const related = allBills.data.filter(b => payment.relatedBillIds.includes(b.id))
      return { ...allBills, data: related }
    },
    [payment]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="付款单详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!payment) {
    return (
      <div className="space-y-6">
        <PageHeader title="付款单详情">
          <Button variant="outline" asChild>
            <Link href="/receivable-payable/payments">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该付款单信息
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="付款单详情" description={payment.paymentNumber}>
        <Button variant="outline" asChild>
          <Link href="/receivable-payable/payments">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">付款信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">付款单号</dt>
                <dd className="font-medium">{payment.paymentNumber}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">供应商</dt>
                <dd className="font-medium">
                  <Link
                    href={`/receivable-payable/suppliers/${payment.supplierId}`}
                    className="text-primary hover:underline"
                  >
                    {payment.supplierName}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">付款金额</dt>
                <dd className="text-lg font-semibold">{formatAmount(payment.amount)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">付款方式</dt>
                <dd className="font-medium">{payment.paymentMethod}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">付款日期</dt>
                <dd className="font-medium">{formatDate(payment.paymentDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">经办人</dt>
                <dd className="font-medium">{payment.createdBy}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">其他信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 gap-4 text-sm">
              {payment.relatedRequestId && (
                <div>
                  <dt className="text-muted-foreground">关联付款申请</dt>
                  <dd className="font-medium">
                    <Link
                      href={`/receivable-payable/payment-requests/${payment.relatedRequestId}`}
                      className="text-primary hover:underline"
                    >
                      查看付款申请
                    </Link>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-muted-foreground">创建时间</dt>
                <dd className="font-medium">{formatDateTime(payment.createdAt)}</dd>
              </div>
              {payment.remark && (
                <div>
                  <dt className="text-muted-foreground">备注</dt>
                  <dd className="font-medium">{payment.remark}</dd>
                </div>
              )}
            </dl>
          </CardContent>
        </Card>
      </div>

      {payment.relatedBillIds.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">关联应付单</CardTitle>
          </CardHeader>
          <CardContent>
            {billsLoading ? (
              <TableSkeleton rows={2} columns={5} />
            ) : (
              <DataTable
                columns={billColumns}
                data={billsData?.data ?? []}
                searchKey="billNumber"
                searchPlaceholder="搜索单号..."
              />
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
