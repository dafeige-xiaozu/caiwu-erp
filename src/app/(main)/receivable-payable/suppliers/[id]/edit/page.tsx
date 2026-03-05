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
import { Supplier } from '@/types'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const supplierFormSchema = z.object({
  code: z.string().min(1, '请输入供应商编码'),
  name: z.string().min(1, '请输入供应商名称'),
  contactPerson: z.string().min(1, '请输入联系人'),
  phone: z.string().min(1, '请输入电话'),
  email: z.string().email('请输入有效邮箱').or(z.literal('')),
  address: z.string().optional(),
  paymentTermDays: z.coerce.number().int().min(0, '账期天数不能为负'),
  taxNumber: z.string().optional(),
  bankName: z.string().optional(),
  bankAccount: z.string().optional(),
  remark: z.string().optional(),
})

type SupplierFormValues = z.infer<typeof supplierFormSchema>

export default function EditSupplierPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()

  const { data: supplier, isLoading } = useMockQuery(
    () => db.getById<Supplier>('suppliers', id),
    [id]
  )

  const form = useForm<SupplierFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(supplierFormSchema) as any,
    defaultValues: {
      code: '',
      name: '',
      contactPerson: '',
      phone: '',
      email: '',
      address: '',
      paymentTermDays: 30,
      taxNumber: '',
      bankName: '',
      bankAccount: '',
      remark: '',
    },
  })

  useEffect(() => {
    if (supplier) {
      form.reset({
        code: supplier.code,
        name: supplier.name,
        contactPerson: supplier.contactPerson,
        phone: supplier.phone,
        email: supplier.email || '',
        address: supplier.address || '',
        paymentTermDays: supplier.paymentTermDays,
        taxNumber: supplier.taxNumber || '',
        bankName: supplier.bankName || '',
        bankAccount: supplier.bankAccount || '',
        remark: supplier.remark || '',
      })
    }
  }, [supplier, form])

  const { mutate, isLoading: isSaving } = useMockMutation(
    (values: SupplierFormValues) =>
      db.update<Supplier>('suppliers', id, {
        ...values,
        email: values.email || '',
        address: values.address || '',
        taxNumber: values.taxNumber || '',
        bankName: values.bankName || '',
        bankAccount: values.bankAccount || '',
      }),
    {
      onSuccess: () => {
        router.push(`/receivable-payable/suppliers/${id}`)
      },
    }
  )

  const onSubmit = (values: SupplierFormValues) => {
    mutate(values)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="编辑供应商" />
        <TableSkeleton rows={3} columns={3} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="编辑供应商" description={supplier?.name}>
        <Button variant="outline" asChild>
          <Link href={`/receivable-payable/suppliers/${id}`}>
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
                      <FormLabel>供应商编码</FormLabel>
                      <FormControl>
                        <Input placeholder="如 S006" {...field} />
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
                      <FormLabel>供应商名称</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入供应商名称" {...field} />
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
              <Link href={`/receivable-payable/suppliers/${id}`}>取消</Link>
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
