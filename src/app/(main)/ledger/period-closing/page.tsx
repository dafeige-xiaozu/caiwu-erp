'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { CheckCircle2, Circle, AlertCircle, ArrowRight, Lock } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { ConfirmDialog } from '@/components/shared/confirm-dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { generateId } from '@/lib/utils'
import {
  Voucher,
  VoucherStatus,
  VoucherType,
  AccountingPeriod,
} from '@/types'

export default function PeriodClosingPage() {
  const [confirmAction, setConfirmAction] = useState<{
    open: boolean
    type: 'carry-forward' | 'close-period'
  }>({ open: false, type: 'carry-forward' })

  const { data: vouchersResult, isLoading: vouchersLoading, refetch: refetchVouchers } = useMockQuery(
    () => db.getAll<Voucher>('vouchers', undefined, { page: 1, pageSize: 9999 }),
    []
  )

  const { data: periodsResult, isLoading: periodsLoading, refetch: refetchPeriods } = useMockQuery(
    () => db.getAll<AccountingPeriod>('accountingPeriods', undefined, { page: 1, pageSize: 9999 }),
    []
  )

  const vouchers = vouchersResult?.data || []
  const periods = periodsResult?.data || []

  const currentPeriod = periods.find(p => !p.isClosed)
  const pendingVouchers = vouchers.filter(v => v.status === VoucherStatus.PENDING || v.status === VoucherStatus.DRAFT)
  const approvedNotPosted = vouchers.filter(v => v.status === VoucherStatus.APPROVED)

  const step1Complete = pendingVouchers.length === 0 && approvedNotPosted.length === 0
  const [step2Complete, setStep2Complete] = useState(false)
  const [step3Complete, setStep3Complete] = useState(false)

  const progress = useMemo(() => {
    let completed = 0
    if (step1Complete) completed++
    if (step2Complete) completed++
    if (step3Complete) completed++
    return Math.round((completed / 3) * 100)
  }, [step1Complete, step2Complete, step3Complete])

  const carryForwardMutation = useMockMutation(
    async () => {
      const carryForwardVoucher: Voucher = {
        id: generateId(),
        voucherNumber: `转-2026-001`,
        type: VoucherType.TRANSFER,
        date: currentPeriod ? `${currentPeriod.year}-${String(currentPeriod.month).padStart(2, '0')}-30` : '2026-01-30',
        entries: [
          {
            id: generateId(),
            summary: '结转本期损益-收入',
            accountId: 'a060',
            accountCode: '6001',
            accountName: '主营业务收入',
            debitAmount: 200000,
            creditAmount: 0,
          },
          {
            id: generateId(),
            summary: '结转本期损益-成本',
            accountId: 'a070',
            accountCode: '6401',
            accountName: '主营业务成本',
            debitAmount: 0,
            creditAmount: 120000,
          },
          {
            id: generateId(),
            summary: '结转本期损益',
            accountId: 'a043',
            accountCode: '3103',
            accountName: '本年利润',
            debitAmount: 0,
            creditAmount: 80000,
          },
        ],
        totalDebit: 200000,
        totalCredit: 200000,
        status: VoucherStatus.POSTED,
        attachmentCount: 0,
        createdBy: '系统',
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        approvedBy: '系统',
        approvedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        postedBy: '系统',
        postedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      }
      return db.create('vouchers', carryForwardVoucher)
    },
    {
      onSuccess: () => {
        toast.success('损益结转凭证已生成并过账')
        setStep2Complete(true)
        setConfirmAction({ open: false, type: 'carry-forward' })
        refetchVouchers()
      },
    }
  )

  const closePeriodMutation = useMockMutation(
    async () => {
      if (!currentPeriod) return null
      return db.update<AccountingPeriod>('accountingPeriods', currentPeriod.id, {
        isClosed: true,
        closedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      })
    },
    {
      onSuccess: () => {
        toast.success('期末结账完成')
        setStep3Complete(true)
        setConfirmAction({ open: false, type: 'close-period' })
        refetchPeriods()
      },
    }
  )

  const handleConfirm = () => {
    if (confirmAction.type === 'carry-forward') {
      carryForwardMutation.mutate(undefined as never)
    } else {
      closePeriodMutation.mutate(undefined as never)
    }
  }

  const isLoading = vouchersLoading || periodsLoading

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="期末结转" description="期末结账流程" />
        <TableSkeleton rows={3} columns={3} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="期末结转" description="期末结账流程" />

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">当前会计期间</p>
              <p className="text-xl font-bold">
                {currentPeriod ? currentPeriod.name : '无可用期间'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">结账进度</p>
              <p className="text-xl font-bold">{progress}%</p>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      <div className="space-y-4">
        {/* Step 1 */}
        <Card className={step1Complete ? 'border-green-200 bg-green-50/30' : 'border-orange-200 bg-orange-50/30'}>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="mt-0.5">
                {step1Complete ? (
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-orange-500" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">步骤 1</Badge>
                  <CardTitle className="text-base">检查未审核凭证</CardTitle>
                </div>
                <CardDescription className="mt-1">
                  确保所有凭证已审核并过账后才能进行期末结转
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pl-14">
            {step1Complete ? (
              <p className="text-sm text-green-600">所有凭证已完成审核和过账</p>
            ) : (
              <div className="space-y-2">
                {pendingVouchers.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-orange-600">
                    <Circle className="h-3 w-3" />
                    <span>{pendingVouchers.length} 张凭证待审核/草稿状态</span>
                  </div>
                )}
                {approvedNotPosted.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-orange-600">
                    <Circle className="h-3 w-3" />
                    <span>{approvedNotPosted.length} 张凭证已审核但未过账</span>
                  </div>
                )}
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <Link href="/ledger/vouchers">
                    前往凭证管理
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Step 2 */}
        <Card className={step2Complete ? 'border-green-200 bg-green-50/30' : ''}>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="mt-0.5">
                {step2Complete ? (
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                ) : (
                  <Circle className="h-6 w-6 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">步骤 2</Badge>
                  <CardTitle className="text-base">损益结转</CardTitle>
                </div>
                <CardDescription className="mt-1">
                  将本期损益类科目余额结转到本年利润科目
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pl-14">
            {step2Complete ? (
              <p className="text-sm text-green-600">损益结转凭证已生成并过账</p>
            ) : (
              <Button
                size="sm"
                disabled={!step1Complete}
                onClick={() => setConfirmAction({ open: true, type: 'carry-forward' })}
              >
                生成结转凭证
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Step 3 */}
        <Card className={step3Complete ? 'border-green-200 bg-green-50/30' : ''}>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="mt-0.5">
                {step3Complete ? (
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                ) : (
                  <Circle className="h-6 w-6 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">步骤 3</Badge>
                  <CardTitle className="text-base">期末结账</CardTitle>
                </div>
                <CardDescription className="mt-1">
                  关闭当前会计期间，结账后该期间不可再录入凭证
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pl-14">
            {step3Complete ? (
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Lock className="h-4 w-4" />
                <span>当前期间已关闭</span>
              </div>
            ) : (
              <Button
                size="sm"
                disabled={!step2Complete}
                onClick={() => setConfirmAction({ open: true, type: 'close-period' })}
              >
                期末结账
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmAction.open}
        onOpenChange={(open) => setConfirmAction(prev => ({ ...prev, open }))}
        title={confirmAction.type === 'carry-forward' ? '损益结转' : '期末结账'}
        description={
          confirmAction.type === 'carry-forward'
            ? '将自动生成损益结转凭证，将收入和费用类科目余额结转至本年利润。确认继续？'
            : `确认关闭 ${currentPeriod?.name || ''} 会计期间？关闭后该期间将不可再录入凭证。`
        }
        confirmText="确认"
        onConfirm={handleConfirm}
      />
    </div>
  )
}
