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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PageHeader } from '@/components/shared/page-header'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Material } from '@/types'
import { MATERIAL_CATEGORIES, UNITS } from '@/lib/constants'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const materialFormSchema = z.object({
  code: z.string().min(1, '请输入物料编码'),
  name: z.string().min(1, '请输入物料名称'),
  category: z.string().min(1, '请选择分类'),
  specification: z.string().min(1, '请输入规格'),
  unit: z.string().min(1, '请选择单位'),
  barcode: z.string().optional(),
  minStock: z.coerce.number().int().min(0, '最低库存不能为负'),
  maxStock: z.coerce.number().int().min(0, '最高库存不能为负'),
  remark: z.string().optional(),
})

type MaterialFormValues = z.infer<typeof materialFormSchema>

export default function EditMaterialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()

  const { data: material, isLoading } = useMockQuery(
    () => db.getById<Material>('materials', id),
    [id]
  )

  const form = useForm<MaterialFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(materialFormSchema) as any,
    defaultValues: {
      code: '',
      name: '',
      category: '',
      specification: '',
      unit: '',
      barcode: '',
      minStock: 0,
      maxStock: 0,
      remark: '',
    },
  })

  useEffect(() => {
    if (material) {
      form.reset({
        code: material.code,
        name: material.name,
        category: material.category,
        specification: material.specification,
        unit: material.unit,
        barcode: material.barcode || '',
        minStock: material.minStock,
        maxStock: material.maxStock,
        remark: material.remark || '',
      })
    }
  }, [material, form])

  const { mutate, isLoading: isSaving } = useMockMutation(
    (values: MaterialFormValues) =>
      db.update<Material>('materials', id, {
        ...values,
        barcode: values.barcode || undefined,
        remark: values.remark || undefined,
      }),
    {
      onSuccess: () => {
        router.push(`/inventory/materials/${id}`)
      },
    }
  )

  const onSubmit = (values: MaterialFormValues) => {
    mutate(values)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="编辑物料" />
        <TableSkeleton rows={3} columns={3} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="编辑物料" description={material?.name}>
        <Button variant="outline" asChild>
          <Link href={`/inventory/materials/${id}`}>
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
                      <FormLabel>物料编码</FormLabel>
                      <FormControl>
                        <Input placeholder="如 M011" {...field} />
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
                      <FormLabel>物料名称</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入物料名称" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>分类</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="请选择分类" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {MATERIAL_CATEGORIES.map(c => (
                            <SelectItem key={c.value} value={c.value}>
                              {c.label}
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
                  name="specification"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>规格</FormLabel>
                      <FormControl>
                        <Input placeholder="如 25kg/袋" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="unit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>单位</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="请选择单位" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {UNITS.map(u => (
                            <SelectItem key={u.value} value={u.value}>
                              {u.label}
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
                  name="barcode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>条码</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入条码" {...field} />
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
              <CardTitle className="text-base">库存设置</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <FormField
                  control={form.control}
                  name="minStock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>最低库存</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="maxStock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>最高库存</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0" {...field} />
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
              <Link href={`/inventory/materials/${id}`}>取消</Link>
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
