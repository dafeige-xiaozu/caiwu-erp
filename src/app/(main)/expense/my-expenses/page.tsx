'use client'

import { useMemo, useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useRouter } from 'next/navigation'
import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { StatusBadge, expenseStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { ExpenseReport, ExpenseStatusLabels, ExpenseTypeLabels } from '@/types'
import { formatDate } from '@/lib/format'

export default function MyExpensesPage() {
  const router = useRouter()
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const { data, isLoading } = useMockQuery(
    () => db.getAll<ExpenseReport>('expenses'),
    []
  )

  const filteredData = useMemo(() => {
    if (!data?.data) return []
    if (statusFilter === 'all') return data.data
    return data.data.filter((item) => item.status === statusFilter)
  }, [data, statusFilter])

  const columns = useMemo<ColumnDef<ExpenseReport>[]>(
    () => [
      {
        accessorKey: 'reportNumber',
        header: '单号',
        cell: ({ row }) => (
          <span className="font-medium text-sm">{row.original.reportNumber}</span>
        ),
      },
      {
        accessorKey: 'title',
        header: '标题',
      },
      {
        accessorKey: 'type',
        header: '类型',
        cell: ({ row }) => ExpenseTypeLabels[row.original.type],
      },
      {
        accessorKey: 'totalAmount',
        header: '金额',
        cell: ({ row }) => <AmountDisplay value={row.original.totalAmount} />,
      },
      {
        accessorKey: 'status',
        header: '状态',
        cell: ({ row }) => (
          <StatusBadge status={row.original.status} configMap={expenseStatusConfig} />
        ),
      },
      {
        accessorKey: 'submitDate',
        header: '提交日期',
        cell: ({ row }) =>
          row.original.submitDate ? formatDate(row.original.submitDate) : '-',
      },
      {
        id: 'actions',
        header: '操作',
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/expense/my-expenses/${row.original.id}`)}
          >
            <Eye className="mr-1 h-4 w-4" />
            查看
          </Button>
        ),
      },
    ],
    [router]
  )

  const statusToolbar = (
    <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="w-[160px]">
        <SelectValue placeholder="筛选状态" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">全部状态</SelectItem>
        {Object.entries(ExpenseStatusLabels).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )

  return (
    <div className="space-y-6">
      <PageHeader title="我的报销" description="查看您提交的所有报销单" />

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={filteredData}
          searchKey="title"
          searchPlaceholder="搜索报销单..."
          toolbar={statusToolbar}
        />
      )}
    </div>
  )
}
