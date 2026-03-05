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
import { Customer, ReceivableBill } from '@/types'
import { formatAmount, formatDate } from '@/lib/format'
import { ArrowLeft, Pencil } from 'lucide-react'
import Link from 'next/link'
import { ColumnDef } from '@tanstack/react-table'

const billColumns: ColumnDef<ReceivableBill>[] = [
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
    accessorKey: 'receivedAmount',
    header: '已收金额',
    cell: ({ row }) => <AmountDisplay value={row.original.receivedAmount} />,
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

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: customer, isLoading } = useMockQuery(
    () => db.getById<Customer>('customers', id),
    [id]
  )

  const { data: billsData, isLoading: billsLoading } = useMockQuery(
    () => db.getAll<ReceivableBill>('receivableBills', { customerId: id }),
    [id]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="客户详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="space-y-6">
        <PageHeader title="客户详情">
          <Button variant="outline" asChild>
            <Link href="/receivable-payable/customers">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该客户信息
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="客户详情" description={customer.name}>
        <Button variant="outline" asChild>
          <Link href="/receivable-payable/customers">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
        <Button asChild>
          <Link href={`/receivable-payable/customers/${id}/edit`}>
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
                <dt className="text-muted-foreground">客户编码</dt>
                <dd className="font-medium">{customer.code}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">客户名称</dt>
                <dd className="font-medium">{customer.name}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">联系人</dt>
                <dd className="font-medium">{customer.contactPerson}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">电话</dt>
                <dd className="font-medium">{customer.phone}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">邮箱</dt>
                <dd className="font-medium">{customer.email || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">地址</dt>
                <dd className="font-medium">{customer.address || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">状态</dt>
                <dd>
                  <Badge variant={customer.enabled ? 'default' : 'secondary'}>
                    {customer.enabled ? '启用' : '停用'}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">创建日期</dt>
                <dd className="font-medium">{formatDate(customer.createdAt)}</dd>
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
                <dt className="text-muted-foreground">信用额度</dt>
                <dd className="font-medium">{formatAmount(customer.creditLimit)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">账期天数</dt>
                <dd className="font-medium">{customer.paymentTermDays}天</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">税号</dt>
                <dd className="font-medium">{customer.taxNumber || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">开户银行</dt>
                <dd className="font-medium">{customer.bankName || '-'}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-muted-foreground">银行账号</dt>
                <dd className="font-medium">{customer.bankAccount || '-'}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {customer.remark && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">备注</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{customer.remark}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">关联应收单</CardTitle>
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
