'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { PageHeader } from '@/components/shared/page-header'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { OutputInvoice, InputInvoice, InvoiceStatus, CertificationStatus } from '@/types'
import { formatAmount } from '@/lib/format'
import { Download, Send } from 'lucide-react'

export default function VatDeclarationPage() {
  const { data: outputData, isLoading: outputLoading } = useMockQuery(
    () => db.getAll<OutputInvoice>('outputInvoices'),
    []
  )

  const { data: inputData, isLoading: inputLoading } = useMockQuery(
    () => db.getAll<InputInvoice>('inputInvoices'),
    []
  )

  const isLoading = outputLoading || inputLoading

  const outputInvoices = outputData?.data ?? []
  const inputInvoices = inputData?.data ?? []

  // 销项税额：正常发票的税额合计
  const outputTaxAmount = outputInvoices
    .filter((inv) => inv.status === InvoiceStatus.NORMAL)
    .reduce((sum, inv) => sum + inv.taxAmount, 0)

  // 进项税额：已抵扣的发票税额合计
  const inputTaxAmount = inputInvoices
    .filter((inv) => inv.certificationStatus === CertificationStatus.DEDUCTED)
    .reduce((sum, inv) => sum + inv.taxAmount, 0)

  // 进项转出
  const transferOutAmount = inputInvoices
    .filter((inv) => inv.certificationStatus === CertificationStatus.TRANSFERRED_OUT)
    .reduce((sum, inv) => sum + inv.taxAmount, 0)

  // 应纳税额
  const taxPayable = outputTaxAmount - inputTaxAmount + transferOutAmount

  const declarationItems = [
    { name: '销项税额', value: outputTaxAmount },
    { name: '进项税额', value: inputTaxAmount },
    { name: '进项税额转出', value: transferOutAmount },
    { name: '应纳税额', value: taxPayable },
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="增值税申报" />
        <TableSkeleton rows={4} columns={3} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="增值税申报" description="增值税纳税申报表">
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            导出
          </Button>
          <Button>
            <Send className="mr-2 h-4 w-4" />
            提交申报
          </Button>
        </div>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">当前申报期间</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold">2026年1月</p>
          <p className="text-sm text-muted-foreground">增值税一般纳税人适用</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">销项税额</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">¥{formatAmount(outputTaxAmount)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">进项税额</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums text-green-600">¥{formatAmount(inputTaxAmount)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">进项转出</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">¥{formatAmount(transferOutAmount)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">应纳税额</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums text-orange-600">¥{formatAmount(taxPayable)}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">申报明细</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>序号</TableHead>
                  <TableHead>项目</TableHead>
                  <TableHead className="text-right">金额</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {declarationItems.map((item, index) => (
                  <TableRow key={item.name}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-right tabular-nums font-medium">
                      ¥{formatAmount(item.value)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
