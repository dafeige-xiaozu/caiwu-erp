'use client'

import { use } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { StatusBadge, orderStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { PurchaseOrder, OrderItem } from '@/types'
import { formatDate } from '@/lib/format'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const itemColumns: ColumnDef<OrderItem>[] = [
  {
    accessorKey: 'materialCode',
    header: '物料编码',
  },
  {
    accessorKey: 'materialName',
    header: '物料名称',
  },
  {
    accessorKey: 'specification',
    header: '规格',
  },
  {
    accessorKey: 'unit',
    header: '单位',
  },
  {
    accessorKey: 'quantity',
    header: '数量',
  },
  {
    accessorKey: 'unitPrice',
    header: '单价',
    cell: ({ row }) => <AmountDisplay value={row.original.unitPrice} />,
  },
  {
    accessorKey: 'amount',
    header: '金额',
    cell: ({ row }) => <AmountDisplay value={row.original.amount} />,
  },
  {
    accessorKey: 'taxRate',
    header: '税率',
    cell: ({ row }) => `${(row.original.taxRate * 100).toFixed(0)}%`,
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
]

export default function PurchaseOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: order, isLoading } = useMockQuery(
    () => db.getById<PurchaseOrder>('purchaseOrders', id),
    [id]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="采购订单详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="space-y-6">
        <PageHeader title="采购订单详情">
          <Button variant="outline" asChild>
            <Link href="/inventory/purchase-orders">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该采购订单
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="采购订单详情" description={order.orderNumber}>
        <Button variant="outline" asChild>
          <Link href="/inventory/purchase-orders">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">基本信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">订单号</dt>
                <dd className="font-medium">{order.orderNumber}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">供应商</dt>
                <dd className="font-medium">{order.supplierName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">订单日期</dt>
                <dd className="font-medium">{formatDate(order.orderDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">预计到货</dt>
                <dd className="font-medium">{formatDate(order.expectedDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">状态</dt>
                <dd>
                  <StatusBadge status={order.status} configMap={orderStatusConfig} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">创建人</dt>
                <dd className="font-medium">{order.createdBy}</dd>
              </div>
              {order.approvedBy && (
                <div>
                  <dt className="text-muted-foreground">审批人</dt>
                  <dd className="font-medium">{order.approvedBy}</dd>
                </div>
              )}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">金额信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">金额合计</dt>
                <dd className="font-medium"><AmountDisplay value={order.totalAmount} /></dd>
              </div>
              <div>
                <dt className="text-muted-foreground">税额合计</dt>
                <dd className="font-medium"><AmountDisplay value={order.taxAmount} /></dd>
              </div>
              <div>
                <dt className="text-muted-foreground">价税合计</dt>
                <dd className="font-medium text-lg"><AmountDisplay value={order.grandTotal} /></dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {order.remark && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">备注</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{order.remark}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">订单明细</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={itemColumns}
            data={order.items}
          />
        </CardContent>
      </Card>
    </div>
  )
}
