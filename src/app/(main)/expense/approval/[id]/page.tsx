'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from '@/components/ui/table'
import { PageHeader } from '@/components/shared/page-header'
import { StatusBadge, expenseStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { ExpenseReport, ExpenseTypeLabels } from '@/types'
import { formatDate, formatDateTime } from '@/lib/format'

export default function ApprovalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()

  const { data: expense, isLoading } = useMockQuery(
    () => db.getById<ExpenseReport>('expenses', id),
    [id]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!expense) {
    return (
      <div className="space-y-6">
        <PageHeader title="报销单详情">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该报销单
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title={expense.reportNumber}>
        <div className="flex items-center gap-3">
          <StatusBadge status={expense.status} configMap={expenseStatusConfig} />
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回
          </Button>
        </div>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm text-muted-foreground">标题</p>
              <p className="font-medium">{expense.title}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">申请人</p>
              <p className="font-medium">{expense.applicantName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">部门</p>
              <p className="font-medium">{expense.department}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">报销类型</p>
              <p className="font-medium">{ExpenseTypeLabels[expense.type]}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">报销金额</p>
              <AmountDisplay value={expense.totalAmount} className="font-medium" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">提交日期</p>
              <p className="font-medium">
                {expense.submitDate ? formatDate(expense.submitDate) : '-'}
              </p>
            </div>
            {expense.remark && (
              <div className="sm:col-span-2 lg:col-span-3">
                <p className="text-sm text-muted-foreground">备注</p>
                <p className="font-medium">{expense.remark}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">费用明细</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>日期</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>说明</TableHead>
                  <TableHead className="text-right">金额</TableHead>
                  <TableHead>发票号</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expense.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{formatDate(item.date)}</TableCell>
                    <TableCell>{ExpenseTypeLabels[item.type]}</TableCell>
                    <TableCell>{item.description}</TableCell>
                    <TableCell className="text-right">
                      <AmountDisplay value={item.amount} />
                    </TableCell>
                    <TableCell>{item.invoiceNumber || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={3} className="text-right font-medium">
                    合计
                  </TableCell>
                  <TableCell className="text-right">
                    <AmountDisplay value={expense.totalAmount} className="font-bold" />
                  </TableCell>
                  <TableCell />
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </CardContent>
      </Card>

      {expense.approvalHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">审批记录</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative pl-6">
              {expense.approvalHistory.map((record, index) => {
                const isApprove = record.action === 'approve'
                const isLast = index === expense.approvalHistory.length - 1
                return (
                  <div key={record.id} className="relative pb-6 last:pb-0">
                    {!isLast && (
                      <div className="absolute left-[-17px] top-6 h-full w-px bg-border" />
                    )}
                    <div
                      className={`absolute left-[-22px] top-1 flex h-[22px] w-[22px] items-center justify-center rounded-full ${
                        isApprove
                          ? 'bg-green-100 text-green-600'
                          : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {isApprove ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">
                          {record.approverName}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            isApprove ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          {isApprove ? '审批通过' : '已驳回'}
                        </span>
                      </div>
                      {record.comment && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {record.comment}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-muted-foreground">
                        {formatDateTime(record.timestamp)}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
