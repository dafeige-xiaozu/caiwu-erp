'use client'

import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useRouter } from 'next/navigation'
import { Plus, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { StatusBadge, expenseStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { ExpenseReport, ExpenseTypeLabels } from '@/types'
import { formatDate } from '@/lib/format'

export default function ExpenseApplyPage() {
  const router = useRouter()

  const { data, isLoading } = useMockQuery(
    () => db.getAll<ExpenseReport>('expenses'),
    []
  )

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

  return (
    <div className="space-y-6">
      <PageHeader title="报销申请" description="创建和管理您的报销申请单">
        <Button onClick={() => router.push('/expense/apply/new')}>
          <Plus className="mr-2 h-4 w-4" />
          新建报销单
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="title"
          searchPlaceholder="搜索报销单..."
        />
      )}
    </div>
  )
}
