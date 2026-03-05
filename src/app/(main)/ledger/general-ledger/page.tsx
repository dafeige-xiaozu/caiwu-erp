'use client'

import { useState, useMemo } from 'react'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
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
  TableFooter,
} from '@/components/ui/table'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { Account, AccountBalance } from '@/types'

function generateBalanceData(accounts: Account[]): AccountBalance[] {
  const topLevelAccounts = accounts.filter(a => a.level === 1)
  return topLevelAccounts.map((account) => {
    const baseAmount = Math.floor(Math.random() * 500000) + 10000
    const periodDebit = Math.floor(Math.random() * 200000)
    const periodCredit = Math.floor(Math.random() * 200000)
    const isDebit = account.balanceDirection === 'debit'

    const periodBeginDebit = isDebit ? baseAmount : 0
    const periodBeginCredit = isDebit ? 0 : baseAmount
    const periodEndDebit = isDebit ? baseAmount + periodDebit - periodCredit : 0
    const periodEndCredit = isDebit ? 0 : baseAmount + periodCredit - periodDebit

    return {
      accountId: account.id,
      accountCode: account.code,
      accountName: account.name,
      periodBeginDebit: periodBeginDebit,
      periodBeginCredit: periodBeginCredit,
      periodDebit,
      periodCredit,
      periodEndDebit: Math.max(0, periodEndDebit),
      periodEndCredit: Math.max(0, periodEndCredit),
    }
  })
}

const periodOptions = [
  { value: '2026-01', label: '2026年1月' },
  { value: '2026-02', label: '2026年2月' },
  { value: '2026-03', label: '2026年3月' },
  { value: '2025-12', label: '2025年12月' },
  { value: '2025-11', label: '2025年11月' },
]

export default function GeneralLedgerPage() {
  const [selectedAccount, setSelectedAccount] = useState<string>('all')
  const [selectedPeriod, setSelectedPeriod] = useState<string>('2026-01')

  const { data: accountsResult, isLoading } = useMockQuery(
    () => db.getAll<Account>('accounts', undefined, { page: 1, pageSize: 9999 }, 'code', 'asc'),
    []
  )

  const accounts = accountsResult?.data || []
  const topLevelAccounts = accounts.filter(a => a.level === 1)

  const balanceData = useMemo(() => {
    const data = generateBalanceData(topLevelAccounts)
    if (selectedAccount === 'all') return data
    return data.filter(d => d.accountId === selectedAccount)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topLevelAccounts.length, selectedAccount, selectedPeriod])

  const totals = useMemo(() => {
    return balanceData.reduce(
      (acc, item) => ({
        periodBeginDebit: acc.periodBeginDebit + item.periodBeginDebit,
        periodBeginCredit: acc.periodBeginCredit + item.periodBeginCredit,
        periodDebit: acc.periodDebit + item.periodDebit,
        periodCredit: acc.periodCredit + item.periodCredit,
        periodEndDebit: acc.periodEndDebit + item.periodEndDebit,
        periodEndCredit: acc.periodEndCredit + item.periodEndCredit,
      }),
      {
        periodBeginDebit: 0,
        periodBeginCredit: 0,
        periodDebit: 0,
        periodCredit: 0,
        periodEndDebit: 0,
        periodEndCredit: 0,
      }
    )
  }, [balanceData])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="总账查询" description="查看各科目总账余额" />
        <TableSkeleton rows={10} columns={8} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="总账查询" description="查看各科目总账余额" />

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="grid gap-2">
              <Label>科目</Label>
              <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部一级科目</SelectItem>
                  {topLevelAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      {account.code} {account.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>会计期间</Label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {periodOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>科目编码</TableHead>
              <TableHead>科目名称</TableHead>
              <TableHead className="text-right">期初借方</TableHead>
              <TableHead className="text-right">期初贷方</TableHead>
              <TableHead className="text-right">本期借方</TableHead>
              <TableHead className="text-right">本期贷方</TableHead>
              <TableHead className="text-right">期末借方</TableHead>
              <TableHead className="text-right">期末贷方</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {balanceData.map((item) => (
              <TableRow key={item.accountId}>
                <TableCell className="font-mono text-sm">{item.accountCode}</TableCell>
                <TableCell>{item.accountName}</TableCell>
                <TableCell className="text-right">
                  {item.periodBeginDebit > 0 ? <AmountDisplay value={item.periodBeginDebit} /> : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {item.periodBeginCredit > 0 ? <AmountDisplay value={item.periodBeginCredit} /> : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {item.periodDebit > 0 ? <AmountDisplay value={item.periodDebit} /> : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {item.periodCredit > 0 ? <AmountDisplay value={item.periodCredit} /> : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {item.periodEndDebit > 0 ? <AmountDisplay value={item.periodEndDebit} /> : '-'}
                </TableCell>
                <TableCell className="text-right">
                  {item.periodEndCredit > 0 ? <AmountDisplay value={item.periodEndCredit} /> : '-'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2} className="text-right font-medium">
                合计
              </TableCell>
              <TableCell className="text-right font-medium">
                <AmountDisplay value={totals.periodBeginDebit} />
              </TableCell>
              <TableCell className="text-right font-medium">
                <AmountDisplay value={totals.periodBeginCredit} />
              </TableCell>
              <TableCell className="text-right font-medium">
                <AmountDisplay value={totals.periodDebit} />
              </TableCell>
              <TableCell className="text-right font-medium">
                <AmountDisplay value={totals.periodCredit} />
              </TableCell>
              <TableCell className="text-right font-medium">
                <AmountDisplay value={totals.periodEndDebit} />
              </TableCell>
              <TableCell className="text-right font-medium">
                <AmountDisplay value={totals.periodEndCredit} />
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  )
}
