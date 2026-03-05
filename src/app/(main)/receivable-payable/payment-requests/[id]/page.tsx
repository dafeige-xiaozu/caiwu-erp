'use client'

import { use } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, paymentRequestStatusConfig, billStatusConfig } from '@/components/shared/status-badge'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { PaymentRequest, PayableBill } from '@/types'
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
]

export default function PaymentRequestDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: request, isLoading } = useMockQuery(
    () => db.getById<PaymentRequest>('paymentRequests', id),
    [id]
  )

  const { data: billsData, isLoading: billsLoading } = useMockQuery(
    async () => {
      if (!request) return { data: [], total: 0, page: 1, pageSize: 100, totalPages: 0 }
      const allBills = await db.getAll<PayableBill>('payableBills')
      const related = allBills.data.filter(b => request.relatedBillIds.includes(b.id))
      return { ...allBills, data: related }
    },
    [request]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="付款申请详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!request) {
    return (
      <div className="space-y-6">
        <PageHeader title="付款申请详情">
          <Button variant="outline" asChild>
            <Link href="/receivable-payable/payment-requests">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该付款申请信息
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="付款申请详情" description={request.requestNumber}>
        <Button variant="outline" asChild>
          <Link href="/receivable-payable/payment-requests">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">申请信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">申请单号</dt>
                <dd className="font-medium">{request.requestNumber}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">供应商</dt>
                <dd className="font-medium">
                  <Link
                    href={`/receivable-payable/suppliers/${request.supplierId}`}
                    className="text-primary hover:underline"
                  >
                    {request.supplierName}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">付款金额</dt>
                <dd className="font-medium">{formatAmount(request.amount)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">状态</dt>
                <dd>
                  <StatusBadge status={request.status} configMap={paymentRequestStatusConfig} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">申请日期</dt>
                <dd className="font-medium">{formatDate(request.requestDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">申请人</dt>
                <dd className="font-medium">{request.createdBy}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">审批信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">付款原因</dt>
                <dd className="font-medium">{request.reason}</dd>
              </div>
              {request.approvedBy && (
                <div>
                  <dt className="text-muted-foreground">审批人</dt>
                  <dd className="font-medium">{request.approvedBy}</dd>
                </div>
              )}
              {request.approvedAt && (
                <div>
                  <dt className="text-muted-foreground">审批时间</dt>
                  <dd className="font-medium">{formatDateTime(request.approvedAt)}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted-foreground">创建时间</dt>
                <dd className="font-medium">{formatDateTime(request.createdAt)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {request.remark && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">备注</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{request.remark}</p>
          </CardContent>
        </Card>
      )}

      {request.relatedBillIds.length > 0 && (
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
