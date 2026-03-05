'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Customer, ReceivableBill, ReceiptRecord, BillStatus } from '@/types'
import { formatDate } from '@/lib/format'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const receiptFormSchema = z.object({
  customerId: z.string().min(1, '请选择客户'),
  amount: z.coerce.number().positive('收款金额必须大于0'),
  paymentMethod: z.string().min(1, '请选择收款方式'),
  receiptDate: z.string().min(1, '请选择收款日期'),
  remark: z.string().optional(),
})

type ReceiptFormValues = z.infer<typeof receiptFormSchema>

const paymentMethods = ['银行转账', '现金', '支票', '承兑汇票', '电子支付']

export default function NewReceiptPage() {
  const router = useRouter()
  const [selectedBillIds, setSelectedBillIds] = useState<string[]>([])

  const form = useForm<ReceiptFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(receiptFormSchema) as any,
    defaultValues: {
      customerId: '',
      amount: 0,
      paymentMethod: '',
      receiptDate: new Date().toISOString().split('T')[0],
      remark: '',
    },
  })

  const watchCustomerId = form.watch('customerId')

  const { data: customersData, isLoading: customersLoading } = useMockQuery(
    () => db.getAll<Customer>('customers'),
    []
  )

  const { data: billsData } = useMockQuery(
    async () => {
      if (!watchCustomerId) return { data: [], total: 0, page: 1, pageSize: 100, totalPages: 0 }
      const result = await db.getAll<ReceivableBill>('receivableBills', { customerId: watchCustomerId })
      return {
        ...result,
        data: result.data.filter(b => b.status !== BillStatus.SETTLED),
      }
    },
    [watchCustomerId]
  )

  const customers = customersData?.data ?? []
  const pendingBills = billsData?.data ?? []

  const toggleBill = (billId: string) => {
    setSelectedBillIds(prev =>
      prev.includes(billId) ? prev.filter(id => id !== billId) : [...prev, billId]
    )
  }

  const { mutate, isLoading } = useMockMutation(
    (values: ReceiptFormValues) => {
      const customer = customers.find(c => c.id === values.customerId)
      return db.create<ReceiptRecord>('receiptRecords', {
        ...values,
        id: `rr${Date.now()}`,
        receiptNumber: `RC-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
        customerName: customer?.name ?? '',
        relatedBillIds: selectedBillIds,
        createdBy: '当前用户',
        createdAt: new Date().toISOString(),
      })
    },
    {
      onSuccess: () => {
        router.push('/receivable-payable/receipts')
      },
    }
  )

  const onSubmit = (values: ReceiptFormValues) => {
    mutate(values)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="新增收款单" description="录入客户收款信息">
        <Button variant="outline" asChild>
          <Link href="/receivable-payable/receipts">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      {customersLoading ? (
        <TableSkeleton rows={4} columns={3} />
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">收款信息</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <FormField
                    control={form.control}
                    name="customerId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>客户</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value)
                            setSelectedBillIds([])
                          }}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="请选择客户" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {customers.map(c => (
                              <SelectItem key={c.id} value={c.id}>
                                {c.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>收款金额</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="0.00" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>收款方式</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="请选择收款方式" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {paymentMethods.map(m => (
                              <SelectItem key={m} value={m}>
                                {m}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="receiptDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>收款日期</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            {watchCustomerId && pendingBills.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">关联应收单</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingBills.map(bill => (
                      <div
                        key={bill.id}
                        className="flex items-center gap-4 rounded-lg border p-3"
                      >
                        <Checkbox
                          id={bill.id}
                          checked={selectedBillIds.includes(bill.id)}
                          onCheckedChange={() => toggleBill(bill.id)}
                        />
                        <Label htmlFor={bill.id} className="flex-1 cursor-pointer">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-medium">{bill.billNumber}</span>
                              <span className="ml-2 text-sm text-muted-foreground">
                                到期日: {formatDate(bill.dueDate)}
                              </span>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-muted-foreground">剩余金额</div>
                              <AmountDisplay value={bill.remainingAmount} />
                            </div>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-base">其他信息</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="remark"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>备注</FormLabel>
                      <FormControl>
                        <Textarea placeholder="请输入备注信息" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
              <Button variant="outline" type="button" asChild>
                <Link href="/receivable-payable/receipts">取消</Link>
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? '保存中...' : '保存'}
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  )
}
