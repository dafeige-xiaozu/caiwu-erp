'use client'

import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useRouter } from 'next/navigation'
import { Eye, CheckCircle2, XCircle, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { StatusBadge, expenseStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { ExpenseReport, ExpenseStatus } from '@/types'
import { formatDate } from '@/lib/format'
import { toast } from 'sonner'

export default function ExpenseApprovalPage() {
  const router = useRouter()

  const { data, isLoading } = useMockQuery(
    () => db.getAll<ExpenseReport>('expenses'),
    []
  )

  const pendingData = useMemo(() => {
    if (!data?.data) return []
    return data.data.filter(
      (item) =>
        item.status !== ExpenseStatus.DRAFT && item.status !== ExpenseStatus.PAID
    )
  }, [data])

  const handleApprove = (report: ExpenseReport) => {
    toast.success(`报销单 ${report.reportNumber} 已审批通过`)
  }

  const handleReject = (report: ExpenseReport) => {
    toast.error(`报销单 ${report.reportNumber} 已驳回`)
  }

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
        accessorKey: 'applicantName',
        header: '申请人',
      },
      {
        accessorKey: 'department',
        header: '部门',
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() =>
                  router.push(`/expense/approval/${row.original.id}`)
                }
              >
                <Eye className="mr-2 h-4 w-4" />
                查看详情
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleApprove(row.original)}>
                <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" />
                审批通过
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleReject(row.original)}>
                <XCircle className="mr-2 h-4 w-4 text-red-600" />
                驳回
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [router]
  )

  return (
    <div className="space-y-6">
      <PageHeader title="报销审批" description="审核待审批的报销申请单" />

      {isLoading ? (
        <TableSkeleton rows={5} columns={7} />
      ) : (
        <DataTable
          columns={columns}
          data={pendingData}
          searchKey="title"
          searchPlaceholder="搜索报销单..."
        />
      )}
    </div>
  )
}
