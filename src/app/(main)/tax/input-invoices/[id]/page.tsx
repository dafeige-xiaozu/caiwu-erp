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
import { StatusBadge, invoiceStatusConfig, certificationStatusConfig } from '@/components/shared/status-badge'
import { ConfirmDialog } from '@/components/shared/confirm-dialog'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { InputInvoice, InvoiceTypeLabels, CertificationStatus } from '@/types'
import { formatDate, formatAmount } from '@/lib/format'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function InputInvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [certifyDialogOpen, setCertifyDialogOpen] = useState(false)

  const { data: invoice, isLoading, refetch } = useMockQuery(
    () => db.getById<InputInvoice>('inputInvoices', id),
    [id]
  )

  const handleCertify = async () => {
    await db.update('inputInvoices', id, {
      certificationStatus: CertificationStatus.CERTIFIED,
      certifiedDate: new Date().toISOString().split('T')[0],
    })
    setCertifyDialogOpen(false)
    refetch()
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="进项发票详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!invoice) {
    return (
      <div className="space-y-6">
        <PageHeader title="进项发票详情">
          <Button variant="outline" asChild>
            <Link href="/tax/input-invoices">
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
      <PageHeader title="进项发票详情" description={`发票号码: ${invoice.invoiceNumber}`}>
        <div className="flex items-center gap-2">
          {invoice.certificationStatus === CertificationStatus.UNCERTIFIED && (
            <Button onClick={() => setCertifyDialogOpen(true)}>
              <CheckCircle className="mr-2 h-4 w-4" />
              认证
            </Button>
          )}
          <Button variant="outline" asChild>
            <Link href="/tax/input-invoices">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </div>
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
                <dt className="text-muted-foreground">发票状态</dt>
                <dd>
                  <StatusBadge status={invoice.status} configMap={invoiceStatusConfig} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">开票日期</dt>
                <dd className="font-medium">{formatDate(invoice.invoiceDate)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">录入人</dt>
                <dd className="font-medium">{invoice.createdBy}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">销方信息与认证</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">销方名称</dt>
                <dd className="font-medium">{invoice.sellerName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">销方税号</dt>
                <dd className="font-medium">{invoice.sellerTaxNumber}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">认证状态</dt>
                <dd>
                  <StatusBadge status={invoice.certificationStatus} configMap={certificationStatusConfig} />
                </dd>
              </div>
              {invoice.certifiedDate && (
                <div>
                  <dt className="text-muted-foreground">认证日期</dt>
                  <dd className="font-medium">{formatDate(invoice.certifiedDate)}</dd>
                </div>
              )}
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

      <ConfirmDialog
        open={certifyDialogOpen}
        onOpenChange={setCertifyDialogOpen}
        title="认证发票"
        description={`确认认证发票 ${invoice.invoiceNumber}？`}
        confirmText="确认认证"
        onConfirm={handleCertify}
      />
    </div>
  )
}
