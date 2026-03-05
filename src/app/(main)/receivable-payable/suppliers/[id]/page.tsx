'use client'

import { use } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { StatusBadge, billStatusConfig } from '@/components/shared/status-badge'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { Supplier, PayableBill } from '@/types'
import { formatDate } from '@/lib/format'
import { ArrowLeft, Pencil } from 'lucide-react'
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
]

export default function SupplierDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: supplier, isLoading } = useMockQuery(
    () => db.getById<Supplier>('suppliers', id),
    [id]
  )

  const { data: billsData, isLoading: billsLoading } = useMockQuery(
    () => db.getAll<PayableBill>('payableBills', { supplierId: id }),
    [id]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="供应商详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!supplier) {
    return (
      <div className="space-y-6">
        <PageHeader title="供应商详情">
          <Button variant="outline" asChild>
            <Link href="/receivable-payable/suppliers">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该供应商信息
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="供应商详情" description={supplier.name}>
        <Button variant="outline" asChild>
          <Link href="/receivable-payable/suppliers">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
        <Button asChild>
          <Link href={`/receivable-payable/suppliers/${id}/edit`}>
            <Pencil className="mr-2 h-4 w-4" />
            编辑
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
                <dt className="text-muted-foreground">供应商编码</dt>
                <dd className="font-medium">{supplier.code}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">供应商名称</dt>
                <dd className="font-medium">{supplier.name}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">联系人</dt>
                <dd className="font-medium">{supplier.contactPerson}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">电话</dt>
                <dd className="font-medium">{supplier.phone}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">邮箱</dt>
                <dd className="font-medium">{supplier.email || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">地址</dt>
                <dd className="font-medium">{supplier.address || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">状态</dt>
                <dd>
                  <Badge variant={supplier.enabled ? 'default' : 'secondary'}>
                    {supplier.enabled ? '启用' : '停用'}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">创建日期</dt>
                <dd className="font-medium">{formatDate(supplier.createdAt)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">财务信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">账期天数</dt>
                <dd className="font-medium">{supplier.paymentTermDays}天</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">税号</dt>
                <dd className="font-medium">{supplier.taxNumber || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">开户银行</dt>
                <dd className="font-medium">{supplier.bankName || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">银行账号</dt>
                <dd className="font-medium">{supplier.bankAccount || '-'}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {supplier.remark && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">备注</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{supplier.remark}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">关联应付单</CardTitle>
        </CardHeader>
        <CardContent>
          {billsLoading ? (
            <TableSkeleton rows={3} columns={6} />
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
    </div>
  )
}
