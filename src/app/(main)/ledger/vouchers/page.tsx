'use client'

import { useRouter } from 'next/navigation'
import { ColumnDef } from '@tanstack/react-table'
import { Plus, MoreHorizontal, Eye, CheckCircle, BookOpen } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { StatusBadge, voucherStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { ConfirmDialog } from '@/components/shared/confirm-dialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Voucher, VoucherStatus, VoucherTypeLabels } from '@/types'
import { useState } from 'react'
import Link from 'next/link'

export default function VouchersPage() {
  const router = useRouter()
  const [confirmAction, setConfirmAction] = useState<{
    open: boolean
    type: 'approve' | 'post'
    voucher: Voucher | null
  }>({ open: false, type: 'approve', voucher: null })

  const { data: vouchersResult, isLoading, refetch } = useMockQuery(
    () => db.getAll<Voucher>('vouchers', undefined, { page: 1, pageSize: 9999 }, 'date', 'desc'),
    []
  )

  const vouchers = vouchersResult?.data || []

  const approveMutation = useMockMutation(
    (id: string) =>
      db.update<Voucher>('vouchers', id, {
        status: VoucherStatus.APPROVED,
        approvedBy: '当前用户',
        approvedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      }),
    {
      onSuccess: () => {
        toast.success('凭证审核通过')
        setConfirmAction({ open: false, type: 'approve', voucher: null })
        refetch()
      },
    }
  )

  const postMutation = useMockMutation(
    (id: string) =>
      db.update<Voucher>('vouchers', id, {
        status: VoucherStatus.POSTED,
        postedBy: '当前用户',
        postedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      }),
    {
      onSuccess: () => {
        toast.success('凭证过账成功')
        setConfirmAction({ open: false, type: 'post', voucher: null })
        refetch()
      },
    }
  )

  const handleConfirm = () => {
    if (!confirmAction.voucher) return
    if (confirmAction.type === 'approve') {
      approveMutation.mutate(confirmAction.voucher.id)
    } else {
      postMutation.mutate(confirmAction.voucher.id)
    }
  }

  const columns: ColumnDef<Voucher>[] = [
    {
      accessorKey: 'voucherNumber',
      header: '凭证号',
      cell: ({ row }) => (
        <Link
          href={`/ledger/vouchers/${row.original.id}`}
          className="font-mono text-sm text-primary hover:underline"
        >
          {row.original.voucherNumber}
        </Link>
      ),
    },
    {
      accessorKey: 'type',
      header: '类型',
      cell: ({ row }) => (
        <span>{VoucherTypeLabels[row.original.type]}</span>
      ),
    },
    {
      accessorKey: 'date',
      header: '日期',
    },
    {
      id: 'summary',
      header: '摘要',
      cell: ({ row }) => (
        <span className="max-w-[200px] truncate block">
          {row.original.entries[0]?.summary || '-'}
        </span>
      ),
    },
    {
      accessorKey: 'totalDebit',
      header: '借方合计',
      cell: ({ row }) => <AmountDisplay value={row.original.totalDebit} />,
    },
    {
      accessorKey: 'totalCredit',
      header: '贷方合计',
      cell: ({ row }) => <AmountDisplay value={row.original.totalCredit} />,
    },
    {
      accessorKey: 'status',
      header: '状态',
      cell: ({ row }) => (
        <StatusBadge status={row.original.status} configMap={voucherStatusConfig} />
      ),
    },
    {
      id: 'actions',
      header: '操作',
      cell: ({ row }) => {
        const voucher = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => router.push(`/ledger/vouchers/${voucher.id}`)}>
                <Eye className="mr-2 h-4 w-4" />
                查看详情
              </DropdownMenuItem>
              {voucher.status === VoucherStatus.PENDING && (
                <DropdownMenuItem
                  onClick={() => setConfirmAction({ open: true, type: 'approve', voucher })}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  审核
                </DropdownMenuItem>
              )}
              {voucher.status === VoucherStatus.APPROVED && (
                <DropdownMenuItem
                  onClick={() => setConfirmAction({ open: true, type: 'post', voucher })}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  过账
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="凭证管理" description="查看和管理会计凭证" />
        <TableSkeleton rows={8} columns={8} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="凭证管理" description="查看和管理会计凭证" />

      <DataTable
        columns={columns}
        data={vouchers}
        searchKey="voucherNumber"
        searchPlaceholder="搜索凭证号..."
        toolbar={
          <Button onClick={() => router.push('/ledger/vouchers/new')}>
            <Plus className="mr-2 h-4 w-4" />
            新增凭证
          </Button>
        }
      />

      <ConfirmDialog
        open={confirmAction.open}
        onOpenChange={(open) => setConfirmAction(prev => ({ ...prev, open }))}
        title={confirmAction.type === 'approve' ? '审核凭证' : '过账凭证'}
        description={
          confirmAction.type === 'approve'
            ? `确认审核凭证 ${confirmAction.voucher?.voucherNumber}？审核后凭证将进入已审核状态。`
            : `确认过账凭证 ${confirmAction.voucher?.voucherNumber}？过账后凭证不可再修改。`
        }
        confirmText={confirmAction.type === 'approve' ? '确认审核' : '确认过账'}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
