'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useFieldArray } from 'react-hook-form'
import { toast } from 'sonner'
import { Plus, Trash2, Save, Send } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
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
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { generateId } from '@/lib/utils'
import { formatAmount } from '@/lib/format'
import {
  Account,
  Voucher,
  VoucherEntry,
  VoucherType,
  VoucherTypeLabels,
  VoucherStatus,
} from '@/types'

interface EntryFormItem {
  summary: string
  accountId: string
  debitAmount: string
  creditAmount: string
}

interface VoucherFormValues {
  type: VoucherType
  date: string
  attachmentCount: string
  entries: EntryFormItem[]
}

export default function NewVoucherPage() {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  const { data: accountsResult, isLoading: accountsLoading } = useMockQuery(
    () => db.getAll<Account>('accounts', undefined, { page: 1, pageSize: 9999 }),
    []
  )

  const leafAccounts = useMemo(() => {
    return (accountsResult?.data || []).filter(a => a.isLeaf && a.enabled)
  }, [accountsResult])

  const today = new Date().toISOString().split('T')[0]

  const form = useForm<VoucherFormValues>({
    defaultValues: {
      type: VoucherType.GENERAL,
      date: today,
      attachmentCount: '0',
      entries: [
        { summary: '', accountId: '', debitAmount: '', creditAmount: '' },
        { summary: '', accountId: '', debitAmount: '', creditAmount: '' },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'entries',
  })

  const watchedEntries = form.watch('entries')

  const totalDebit = useMemo(() => {
    return watchedEntries.reduce((sum, entry) => sum + (parseFloat(entry.debitAmount) || 0), 0)
  }, [watchedEntries])

  const totalCredit = useMemo(() => {
    return watchedEntries.reduce((sum, entry) => sum + (parseFloat(entry.creditAmount) || 0), 0)
  }, [watchedEntries])

  const difference = totalDebit - totalCredit

  const { data: vouchersResult } = useMockQuery(
    () => db.getAll<Voucher>('vouchers', undefined, { page: 1, pageSize: 9999 }),
    []
  )

  const saveMutation = useMockMutation(
    (voucher: Voucher) => db.create('vouchers', voucher),
    {
      onSuccess: () => {
        toast.success('凭证保存成功')
        router.push('/ledger/vouchers')
      },
      onError: () => {
        toast.error('保存失败')
        setSubmitting(false)
      },
    }
  )

  const handleSave = (status: VoucherStatus) => {
    const values = form.getValues()

    const validEntries = values.entries.filter(
      e => e.accountId && (parseFloat(e.debitAmount) > 0 || parseFloat(e.creditAmount) > 0)
    )

    if (validEntries.length < 2) {
      toast.error('至少需要两条有效分录')
      return
    }

    if (status === VoucherStatus.PENDING && Math.abs(difference) > 0.001) {
      toast.error('借贷不平衡，无法提交审核')
      return
    }

    setSubmitting(true)

    const existingCount = vouchersResult?.data?.length || 0
    const typeLabel = VoucherTypeLabels[values.type]
    const voucherNumber = `${typeLabel}-2026-${String(existingCount + 1).padStart(3, '0')}`

    const entries: VoucherEntry[] = validEntries.map(entry => {
      const account = leafAccounts.find(a => a.id === entry.accountId)
      return {
        id: generateId(),
        summary: entry.summary,
        accountId: entry.accountId,
        accountCode: account?.code || '',
        accountName: account?.name || '',
        debitAmount: parseFloat(entry.debitAmount) || 0,
        creditAmount: parseFloat(entry.creditAmount) || 0,
      }
    })

    const voucher: Voucher = {
      id: generateId(),
      voucherNumber,
      type: values.type,
      date: values.date,
      entries,
      totalDebit,
      totalCredit,
      status,
      attachmentCount: parseInt(values.attachmentCount) || 0,
      createdBy: '当前用户',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
    }

    saveMutation.mutate(voucher)
  }

  if (accountsLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="新增凭证" description="填写凭证信息" />
        <TableSkeleton rows={5} columns={5} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="新增凭证" description="填写凭证信息">
        <Button variant="outline" onClick={() => router.back()}>
          返回
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="grid gap-2">
              <Label>凭证字号</Label>
              <Select
                value={form.watch('type')}
                onValueChange={(value) => form.setValue('type', value as VoucherType)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(VoucherTypeLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}字
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>日期</Label>
              <Input
                type="date"
                value={form.watch('date')}
                onChange={(e) => form.setValue('date', e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>附件数</Label>
              <Input
                type="number"
                min="0"
                value={form.watch('attachmentCount')}
                onChange={(e) => form.setValue('attachmentCount', e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">摘要</TableHead>
                  <TableHead className="w-[250px]">科目</TableHead>
                  <TableHead className="w-[150px] text-right">借方金额</TableHead>
                  <TableHead className="w-[150px] text-right">贷方金额</TableHead>
                  <TableHead className="w-[60px]" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {fields.map((field, index) => (
                  <TableRow key={field.id}>
                    <TableCell>
                      <Input
                        placeholder="摘要"
                        {...form.register(`entries.${index}.summary`)}
                      />
                    </TableCell>
                    <TableCell>
                      <Select
                        value={form.watch(`entries.${index}.accountId`)}
                        onValueChange={(value) => form.setValue(`entries.${index}.accountId`, value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="选择科目" />
                        </SelectTrigger>
                        <SelectContent>
                          {leafAccounts.map((account) => (
                            <SelectItem key={account.id} value={account.id}>
                              {account.code} {account.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        className="text-right"
                        {...form.register(`entries.${index}.debitAmount`)}
                        onChange={(e) => {
                          form.setValue(`entries.${index}.debitAmount`, e.target.value)
                          if (parseFloat(e.target.value) > 0) {
                            form.setValue(`entries.${index}.creditAmount`, '')
                          }
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        className="text-right"
                        {...form.register(`entries.${index}.creditAmount`)}
                        onChange={(e) => {
                          form.setValue(`entries.${index}.creditAmount`, e.target.value)
                          if (parseFloat(e.target.value) > 0) {
                            form.setValue(`entries.${index}.debitAmount`, '')
                          }
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      {fields.length > 2 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          onClick={() => remove(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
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
                    <AmountDisplay value={totalDebit} />
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    <AmountDisplay value={totalCredit} />
                  </TableCell>
                  <TableCell />
                </TableRow>
                <TableRow>
                  <TableCell colSpan={2} className="text-right">
                    差额
                  </TableCell>
                  <TableCell colSpan={2} className="text-right">
                    <span className={Math.abs(difference) > 0.001 ? 'text-destructive font-medium' : 'text-green-600 font-medium'}>
                      {Math.abs(difference) < 0.001 ? '借贷平衡' : `借方 ${difference > 0 ? '多' : '少'} ¥${formatAmount(Math.abs(difference))}`}
                    </span>
                  </TableCell>
                  <TableCell />
                </TableRow>
              </TableFooter>
            </Table>
          </div>

          <div className="mt-4">
            <Button
              variant="outline"
              onClick={() => append({ summary: '', accountId: '', debitAmount: '', creditAmount: '' })}
            >
              <Plus className="mr-2 h-4 w-4" />
              添加行
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          disabled={submitting}
          onClick={() => handleSave(VoucherStatus.DRAFT)}
        >
          <Save className="mr-2 h-4 w-4" />
          保存草稿
        </Button>
        <Button
          disabled={submitting}
          onClick={() => handleSave(VoucherStatus.PENDING)}
        >
          <Send className="mr-2 h-4 w-4" />
          提交审核
        </Button>
      </div>
    </div>
  )
}
