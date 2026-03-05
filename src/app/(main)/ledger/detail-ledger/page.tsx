'use client'

import { useState, useMemo } from 'react'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { EmptyState } from '@/components/shared/empty-state'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { Account, Voucher, VoucherStatus, LedgerEntry } from '@/types'
import Link from 'next/link'

export default function DetailLedgerPage() {
  const [selectedAccountId, setSelectedAccountId] = useState<string>('')
  const [startDate, setStartDate] = useState<string>('2026-01-01')
  const [endDate, setEndDate] = useState<string>('2026-01-31')

  const { data: accountsResult, isLoading: accountsLoading } = useMockQuery(
    () => db.getAll<Account>('accounts', undefined, { page: 1, pageSize: 9999 }, 'code', 'asc'),
    []
  )

  const { data: vouchersResult, isLoading: vouchersLoading } = useMockQuery(
    () => db.getAll<Voucher>('vouchers', undefined, { page: 1, pageSize: 9999 }, 'date', 'asc'),
    []
  )

  const accounts = useMemo(() => accountsResult?.data || [], [accountsResult])
  const leafAccounts = useMemo(() => accounts.filter(a => a.isLeaf && a.enabled), [accounts])
  const vouchers = vouchersResult?.data || []

  const selectedAccount = accounts.find(a => a.id === selectedAccountId)

  const ledgerEntries: LedgerEntry[] = useMemo(() => {
    if (!selectedAccountId) return []

    const currentAccount = accounts.find(a => a.id === selectedAccountId)
    const postedVouchers = (vouchersResult?.data || []).filter(
      v => v.status === VoucherStatus.POSTED && v.date >= startDate && v.date <= endDate
    )

    let runningBalance = 0
    const isDebitAccount = currentAccount?.balanceDirection === 'debit'

    const entries: LedgerEntry[] = []

    for (const voucher of postedVouchers) {
      for (const entry of voucher.entries) {
        if (entry.accountId === selectedAccountId) {
          if (isDebitAccount) {
            runningBalance += entry.debitAmount - entry.creditAmount
          } else {
            runningBalance += entry.creditAmount - entry.debitAmount
          }

          let direction: 'debit' | 'credit' | 'flat' = 'flat'
          if (runningBalance > 0) {
            direction = isDebitAccount ? 'debit' : 'credit'
          } else if (runningBalance < 0) {
            direction = isDebitAccount ? 'credit' : 'debit'
          }

          entries.push({
            date: voucher.date,
            voucherNumber: voucher.voucherNumber,
            summary: entry.summary,
            debitAmount: entry.debitAmount,
            creditAmount: entry.creditAmount,
            balance: Math.abs(runningBalance),
            direction,
          })
        }
      }
    }

    return entries
  }, [selectedAccountId, vouchersResult, startDate, endDate, accounts])

  const isLoading = accountsLoading || vouchersLoading

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="明细账查询" description="查看科目明细账" />
        <TableSkeleton rows={8} columns={7} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="明细账查询" description="查看科目明细账" />

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label>科目</Label>
              <Select value={selectedAccountId} onValueChange={setSelectedAccountId}>
                <SelectTrigger>
                  <SelectValue placeholder="请选择科目" />
                </SelectTrigger>
                <SelectContent>
                  {leafAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      {account.code} {account.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>开始日期</Label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>结束日期</Label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedAccountId && selectedAccount && (
        <div className="rounded-md border p-4 bg-muted/30">
          <div className="flex items-center gap-4 text-sm">
            <span className="font-mono">{selectedAccount.code}</span>
            <span className="font-medium">{selectedAccount.name}</span>
            <Badge variant="outline">
              {selectedAccount.balanceDirection === 'debit' ? '借方余额' : '贷方余额'}
            </Badge>
          </div>
        </div>
      )}

      {!selectedAccountId ? (
        <Card>
          <CardContent className="py-12">
            <EmptyState
              title="请选择科目"
              description="选择一个科目以查看其明细账"
            />
          </CardContent>
        </Card>
      ) : ledgerEntries.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <EmptyState
              title="暂无明细数据"
              description="所选科目在该期间内没有已过账的凭证分录"
            />
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>日期</TableHead>
                <TableHead>凭证号</TableHead>
                <TableHead>摘要</TableHead>
                <TableHead className="text-right">借方金额</TableHead>
                <TableHead className="text-right">贷方金额</TableHead>
                <TableHead className="text-right">余额</TableHead>
                <TableHead className="text-center">方向</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ledgerEntries.map((entry, index) => (
                <TableRow key={index}>
                  <TableCell>{entry.date}</TableCell>
                  <TableCell>
                    <Link
                      href={`/ledger/vouchers/${vouchers.find(v => v.voucherNumber === entry.voucherNumber)?.id || ''}`}
                      className="font-mono text-sm text-primary hover:underline"
                    >
                      {entry.voucherNumber}
                    </Link>
                  </TableCell>
                  <TableCell>{entry.summary}</TableCell>
                  <TableCell className="text-right">
                    {entry.debitAmount > 0 ? <AmountDisplay value={entry.debitAmount} /> : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {entry.creditAmount > 0 ? <AmountDisplay value={entry.creditAmount} /> : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    <AmountDisplay value={entry.balance} />
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={entry.direction === 'flat' ? 'secondary' : 'outline'}>
                      {entry.direction === 'debit' ? '借' : entry.direction === 'credit' ? '贷' : '平'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
