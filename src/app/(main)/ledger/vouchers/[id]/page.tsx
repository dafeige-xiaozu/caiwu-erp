'use client'

import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { ArrowLeft, Edit, CheckCircle, BookOpen } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { StatusBadge, voucherStatusConfig } from '@/components/shared/status-badge'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { ConfirmDialog } from '@/components/shared/confirm-dialog'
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
import { Separator } from '@/components/ui/separator'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Voucher, VoucherStatus, VoucherTypeLabels } from '@/types'
import { useState } from 'react'

export default function VoucherDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [confirmAction, setConfirmAction] = useState<{
    open: boolean
    type: 'approve' | 'post'
  }>({ open: false, type: 'approve' })

  const { data: voucher, isLoading, refetch } = useMockQuery(
    () => db.getById<Voucher>('vouchers', id),
    [id]
  )

  const approveMutation = useMockMutation(
    () =>
      db.update<Voucher>('vouchers', id, {
        status: VoucherStatus.APPROVED,
        approvedBy: '当前用户',
        approvedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      }),
    {
      onSuccess: () => {
        toast.success('凭证审核通过')
        setConfirmAction({ open: false, type: 'approve' })
        refetch()
      },
    }
  )

  const postMutation = useMockMutation(
    () =>
      db.update<Voucher>('vouchers', id, {
        status: VoucherStatus.POSTED,
        postedBy: '当前用户',
        postedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      }),
    {
      onSuccess: () => {
        toast.success('凭证过账成功')
        setConfirmAction({ open: false, type: 'post' })
        refetch()
      },
    }
  )

  const handleConfirm = () => {
    if (confirmAction.type === 'approve') {
      approveMutation.mutate(undefined as never)
    } else {
      postMutation.mutate(undefined as never)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="凭证详情" />
        <TableSkeleton rows={5} columns={5} />
      </div>
    )
  }

  if (!voucher) {
    return (
      <div className="space-y-6">
        <PageHeader title="凭证详情" />
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            凭证不存在或已被删除
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`凭证 ${voucher.voucherNumber}`}
        description={`${VoucherTypeLabels[voucher.type]}字凭证`}
      >
        <div className="flex items-center gap-2">
          <StatusBadge status={voucher.status} configMap={voucherStatusConfig} />
          {(voucher.status === VoucherStatus.DRAFT || voucher.status === VoucherStatus.REJECTED) && (
            <Button variant="outline" size="sm">
              <Edit className="mr-2 h-4 w-4" />
              编辑
            </Button>
          )}
          {voucher.status === VoucherStatus.PENDING && (
            <Button
              size="sm"
              onClick={() => setConfirmAction({ open: true, type: 'approve' })}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              审核
            </Button>
          )}
          {voucher.status === VoucherStatus.APPROVED && (
            <Button
              size="sm"
              onClick={() => setConfirmAction({ open: true, type: 'post' })}
            >
              <BookOpen className="mr-2 h-4 w-4" />
              过账
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={() => router.push('/ledger/vouchers')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Button>
        </div>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">凭证类型</p>
              <p className="font-medium">{VoucherTypeLabels[voucher.type]}字</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">凭证日期</p>
              <p className="font-medium">{voucher.date}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">附件数</p>
              <p className="font-medium">{voucher.attachmentCount} 张</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">制单人</p>
              <p className="font-medium">{voucher.createdBy}</p>
            </div>
            {voucher.approvedBy && (
              <div>
                <p className="text-sm text-muted-foreground">审核人</p>
                <p className="font-medium">{voucher.approvedBy}</p>
              </div>
            )}
            {voucher.approvedAt && (
              <div>
                <p className="text-sm text-muted-foreground">审核时间</p>
                <p className="font-medium">{voucher.approvedAt}</p>
              </div>
            )}
            {voucher.postedBy && (
              <div>
                <p className="text-sm text-muted-foreground">过账人</p>
                <p className="font-medium">{voucher.postedBy}</p>
              </div>
            )}
            {voucher.postedAt && (
              <div>
                <p className="text-sm text-muted-foreground">过账时间</p>
                <p className="font-medium">{voucher.postedAt}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">分录明细</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>摘要</TableHead>
                  <TableHead>科目编码</TableHead>
                  <TableHead>科目名称</TableHead>
                  <TableHead className="text-right">借方金额</TableHead>
                  <TableHead className="text-right">贷方金额</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {voucher.entries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.summary}</TableCell>
                    <TableCell className="font-mono text-sm">{entry.accountCode}</TableCell>
                    <TableCell>{entry.accountName}</TableCell>
                    <TableCell className="text-right">
                      {entry.debitAmount > 0 ? <AmountDisplay value={entry.debitAmount} /> : '-'}
                    </TableCell>
                    <TableCell className="text-right">
                      {entry.creditAmount > 0 ? <AmountDisplay value={entry.creditAmount} /> : '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={3} className="text-right font-medium">
                    合计
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    <AmountDisplay value={voucher.totalDebit} />
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    <AmountDisplay value={voucher.totalCredit} />
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>

          {voucher.remark && (
            <>
              <Separator className="my-4" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">备注</p>
                <p className="text-sm">{voucher.remark}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={confirmAction.open}
        onOpenChange={(open) => setConfirmAction(prev => ({ ...prev, open }))}
        title={confirmAction.type === 'approve' ? '审核凭证' : '过账凭证'}
        description={
          confirmAction.type === 'approve'
            ? `确认审核凭证 ${voucher.voucherNumber}？审核后凭证将进入已审核状态。`
            : `确认过账凭证 ${voucher.voucherNumber}？过账后凭证不可再修改。`
        }
        confirmText={confirmAction.type === 'approve' ? '确认审核' : '确认过账'}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
