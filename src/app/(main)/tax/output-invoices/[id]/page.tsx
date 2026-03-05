'use client'

import { use } from 'react'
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
import { StatusBadge, invoiceStatusConfig } from '@/components/shared/status-badge'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { OutputInvoice, InvoiceTypeLabels } from '@/types'
import { formatDate, formatAmount } from '@/lib/format'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function OutputInvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: invoice, isLoading } = useMockQuery(
    () => db.getById<OutputInvoice>('outputInvoices', id),
    [id]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="销项发票详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!invoice) {
    return (
      <div className="space-y-6">
        <PageHeader title="销项发票详情">
          <Button variant="outline" asChild>
            <Link href="/tax/output-invoices">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该发票信息
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="销项发票详情" description={`发票号码: ${invoice.invoiceNumber}`}>
        <Button variant="outline" asChild>
          <Link href="/tax/output-invoices">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">发票基本信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">发票号码</dt>
                <dd className="font-medium">{invoice.invoiceNumber}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">发票代码</dt>
                <dd className="font-medium">{invoice.invoiceCode}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">发票类型</dt>
                <dd className="font-medium">{InvoiceTypeLabels[invoice.type]}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">状态</dt>
                <dd>
                  <StatusBadge status={invoice.status} configMap={invoiceStatusConfig} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">开票日期</dt>
                <dd className="font-medium">{formatDate(invoice.invoiceDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">开票人</dt>
                <dd className="font-medium">{invoice.createdBy}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">购方信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">购方名称</dt>
                <dd className="font-medium">{invoice.buyerName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">购方税号</dt>
                <dd className="font-medium">{invoice.buyerTaxNumber}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">发票明细</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>序号</TableHead>
                  <TableHead>商品名称</TableHead>
                  <TableHead>规格</TableHead>
                  <TableHead>单位</TableHead>
                  <TableHead className="text-right">数量</TableHead>
                  <TableHead className="text-right">单价</TableHead>
                  <TableHead className="text-right">金额</TableHead>
                  <TableHead className="text-right">税率</TableHead>
                  <TableHead className="text-right">税额</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.items.map((item, index) => (
                  <TableRow key={item.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.specification}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatAmount(item.unitPrice)}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatAmount(item.amount)}</TableCell>
                    <TableCell className="text-right tabular-nums">{(item.taxRate * 100).toFixed(0)}%</TableCell>
                    <TableCell className="text-right tabular-nums">{formatAmount(item.taxAmount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={6} className="text-right font-medium">
                    合计
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {formatAmount(invoice.amount)}
                  </TableCell>
                  <TableCell />
                  <TableCell className="text-right font-semibold tabular-nums">
                    {formatAmount(invoice.taxAmount)}
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>

          <div className="mt-4 flex justify-end">
            <div className="rounded-lg bg-muted/50 px-6 py-3 text-right">
              <p className="text-sm text-muted-foreground">价税合计</p>
              <p className="text-2xl font-bold tabular-nums">
                ¥{formatAmount(invoice.totalAmount)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {invoice.remark && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">备注</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{invoice.remark}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
