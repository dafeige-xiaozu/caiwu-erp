'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { ReceivableBill, PayableBill, BillStatus, AgingRecord } from '@/types'
import { formatAmount } from '@/lib/format'

function calculateAgingDays(dueDate: string): number {
  const now = new Date()
  const due = new Date(dueDate)
  const diffMs = now.getTime() - due.getTime()
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)))
}

function buildAgingRecords(
  bills: Array<{
    id: string
    name: string
    remainingAmount: number
    dueDate: string
    status: BillStatus
  }>
): AgingRecord[] {
  const map = new Map<string, AgingRecord>()

  for (const bill of bills) {
    if (bill.remainingAmount <= 0) continue

    const existing = map.get(bill.name) || {
      id: bill.id,
      name: bill.name,
      total: 0,
      current: 0,
      days30: 0,
      days60: 0,
      days90: 0,
      days180: 0,
      over180: 0,
    }

    const overdueDays = calculateAgingDays(bill.dueDate)
    const amount = bill.remainingAmount

    existing.total += amount

    if (overdueDays <= 0) {
      existing.current += amount
    } else if (overdueDays <= 30) {
      existing.days30 += amount
    } else if (overdueDays <= 60) {
      existing.days60 += amount
    } else if (overdueDays <= 90) {
      existing.days90 += amount
    } else if (overdueDays <= 180) {
      existing.days180 += amount
    } else {
      existing.over180 += amount
    }

    map.set(bill.name, existing)
  }

  return Array.from(map.values())
}

function AgingTable({ records }: { records: AgingRecord[] }) {
  const totals = useMemo(() => {
    return records.reduce(
      (acc, r) => ({
        total: acc.total + r.total,
        current: acc.current + r.current,
        days30: acc.days30 + r.days30,
        days60: acc.days60 + r.days60,
        days90: acc.days90 + r.days90,
        days180: acc.days180 + r.days180,
        over180: acc.over180 + r.over180,
      }),
      { total: 0, current: 0, days30: 0, days60: 0, days90: 0, days180: 0, over180: 0 }
    )
  }, [records])

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>往来单位</TableHead>
            <TableHead className="text-right">总额</TableHead>
            <TableHead className="text-right">未到期</TableHead>
            <TableHead className="text-right">0-30天</TableHead>
            <TableHead className="text-right">31-60天</TableHead>
            <TableHead className="text-right">61-90天</TableHead>
            <TableHead className="text-right">91-180天</TableHead>
            <TableHead className="text-right">180天以上</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="py-12 text-center text-muted-foreground">
                暂无数据
              </TableCell>
            </TableRow>
          ) : (
            <>
              {records.map(record => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.name}</TableCell>
                  <TableCell className="text-right">
                    <AmountDisplay value={record.total} />
                  </TableCell>
                  <TableCell className="text-right">
                    {record.current > 0 ? formatAmount(record.current) : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {record.days30 > 0 ? formatAmount(record.days30) : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {record.days60 > 0 ? formatAmount(record.days60) : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {record.days90 > 0 ? formatAmount(record.days90) : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {record.days180 > 0 ? formatAmount(record.days180) : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {record.over180 > 0 ? formatAmount(record.over180) : '-'}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-muted/50 font-semibold">
                <TableCell>合计</TableCell>
                <TableCell className="text-right">{formatAmount(totals.total)}</TableCell>
                <TableCell className="text-right">
                  {totals.current > 0 ? formatAmount(totals.current) : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {totals.days30 > 0 ? formatAmount(totals.days30) : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {totals.days60 > 0 ? formatAmount(totals.days60) : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {totals.days90 > 0 ? formatAmount(totals.days90) : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {totals.days180 > 0 ? formatAmount(totals.days180) : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {totals.over180 > 0 ? formatAmount(totals.over180) : '-'}
                </TableCell>
              </TableRow>
            </>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export default function AgingAnalysisPage() {
  const { data: receivablesData, isLoading: receivablesLoading } = useMockQuery(
    () => db.getAll<ReceivableBill>('receivableBills'),
    []
  )

  const { data: payablesData, isLoading: payablesLoading } = useMockQuery(
    () => db.getAll<PayableBill>('payableBills'),
    []
  )

  const isLoading = receivablesLoading || payablesLoading

  const receivableRecords = useMemo(() => {
    if (!receivablesData?.data) return []
    return buildAgingRecords(
      receivablesData.data.map(b => ({
        id: b.id,
        name: b.customerName,
        remainingAmount: b.remainingAmount,
        dueDate: b.dueDate,
        status: b.status,
      }))
    )
  }, [receivablesData])

  const payableRecords = useMemo(() => {
    if (!payablesData?.data) return []
    return buildAgingRecords(
      payablesData.data.map(b => ({
        id: b.id,
        name: b.supplierName,
        remainingAmount: b.remainingAmount,
        dueDate: b.dueDate,
        status: b.status,
      }))
    )
  }, [payablesData])

  return (
    <div className="space-y-6">
      <PageHeader
        title="账龄分析"
        description="分析应收账款和应付账款的账龄分布情况"
      />

      {isLoading ? (
        <TableSkeleton rows={5} columns={8} />
      ) : (
        <Tabs defaultValue="receivable">
          <TabsList>
            <TabsTrigger value="receivable">应收账龄</TabsTrigger>
            <TabsTrigger value="payable">应付账龄</TabsTrigger>
          </TabsList>

          <TabsContent value="receivable" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">应收账款账龄分析</CardTitle>
              </CardHeader>
              <CardContent>
                <AgingTable records={receivableRecords} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payable" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">应付账款账龄分析</CardTitle>
              </CardHeader>
              <CardContent>
                <AgingTable records={payableRecords} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
