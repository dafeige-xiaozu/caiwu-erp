'use client'

import { use, useEffect } from 'react'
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
import { PageHeader } from '@/components/shared/page-header'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Customer } from '@/types'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const customerFormSchema = z.object({
  code: z.string().min(1, '请输入客户编码'),
  name: z.string().min(1, '请输入客户名称'),
  contactPerson: z.string().min(1, '请输入联系人'),
  phone: z.string().min(1, '请输入电话'),
  email: z.string().email('请输入有效邮箱').or(z.literal('')),
  address: z.string().optional(),
  creditLimit: z.coerce.number().min(0, '信用额度不能为负'),
  paymentTermDays: z.coerce.number().int().min(0, '账期天数不能为负'),
  taxNumber: z.string().optional(),
  bankName: z.string().optional(),
  bankAccount: z.string().optional(),
  remark: z.string().optional(),
})

type CustomerFormValues = z.infer<typeof customerFormSchema>

export default function EditCustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()

  const { data: customer, isLoading } = useMockQuery(
    () => db.getById<Customer>('customers', id),
    [id]
  )

  const form = useForm<CustomerFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(customerFormSchema) as any,
    defaultValues: {
      code: '',
      name: '',
      contactPerson: '',
      phone: '',
      email: '',
      address: '',
      creditLimit: 0,
      paymentTermDays: 30,
      taxNumber: '',
      bankName: '',
      bankAccount: '',
      remark: '',
    },
  })

  useEffect(() => {
    if (customer) {
      form.reset({
        code: customer.code,
        name: customer.name,
        contactPerson: customer.contactPerson,
        phone: customer.phone,
        email: customer.email || '',
        address: customer.address || '',
        creditLimit: customer.creditLimit,
        paymentTermDays: customer.paymentTermDays,
        taxNumber: customer.taxNumber || '',
        bankName: customer.bankName || '',
        bankAccount: customer.bankAccount || '',
        remark: customer.remark || '',
      })
    }
  }, [customer, form])

  const { mutate, isLoading: isSaving } = useMockMutation(
    (values: CustomerFormValues) =>
      db.update<Customer>('customers', id, {
        ...values,
        email: values.email || '',
        address: values.address || '',
        taxNumber: values.taxNumber || '',
        bankName: values.bankName || '',
        bankAccount: values.bankAccount || '',
      }),
    {
      onSuccess: () => {
        router.push(`/receivable-payable/customers/${id}`)
      },
    }
  )

  const onSubmit = (values: CustomerFormValues) => {
    mutate(values)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="编辑客户" />
        <TableSkeleton rows={3} columns={3} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="编辑客户" description={customer?.name}>
        <Button variant="outline" asChild>
          <Link href={`/receivable-payable/customers/${id}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回详情
          </Link>
        </Button>
      </PageHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">基本信息</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>客户编码</FormLabel>
                      <FormControl>
                        <Input placeholder="如 C006" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>客户名称</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入客户名称" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contactPerson"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>联系人</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入联系人" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>电话</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入电话" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>邮箱</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入邮箱" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>地址</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入地址" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">财务信息</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <FormField
                  control={form.control}
                  name="creditLimit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>信用额度</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="paymentTermDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>账期天数</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="30" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="taxNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>税号</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入税号" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bankName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>银行名称</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入开户银行" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bankAccount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>银行账号</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入银行账号" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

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
              <Link href={`/receivable-payable/customers/${id}`}>取消</Link>
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? '保存中...' : '保存'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
