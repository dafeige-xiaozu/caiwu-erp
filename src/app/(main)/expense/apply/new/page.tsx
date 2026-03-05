'use client'

import { useRouter } from 'next/navigation'
import { useForm, useFieldArray } from 'react-hook-form'
import { ArrowLeft, Plus, Trash2, Save, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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
import { Label } from '@/components/ui/label'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { ExpenseType, ExpenseTypeLabels } from '@/types'
import { toast } from 'sonner'

interface ExpenseItemForm {
  date: string
  type: ExpenseType
  description: string
  amount: number
  invoiceNumber: string
}

interface FormValues {
  title: string
  type: ExpenseType
  remark: string
  items: ExpenseItemForm[]
}

const defaultItem: ExpenseItemForm = {
  date: new Date().toISOString().slice(0, 10),
  type: ExpenseType.TRAVEL,
  description: '',
  amount: 0,
  invoiceNumber: '',
}

export default function NewExpensePage() {
  const router = useRouter()

  const form = useForm<FormValues>({
    defaultValues: {
      title: '',
      type: ExpenseType.TRAVEL,
      remark: '',
      items: [{ ...defaultItem }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'items',
  })

  const watchedItems = form.watch('items')
  const totalAmount = watchedItems.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  )

  const handleSaveDraft = () => {
    const values = form.getValues()
    if (!values.title) {
      toast.error('请至少填写标题后再保存草稿')
      return
    }
    toast.success('草稿已保存')
    router.push('/expense/my-expenses')
  }

  const onSubmit = (values: FormValues) => {
    if (values.items.length === 0) {
      toast.error('至少添加一条费用明细')
      return
    }
    const hasEmptyItem = values.items.some(
      (item) => !item.date || !item.description || !item.amount
    )
    if (hasEmptyItem) {
      toast.error('请填写完整的费用明细')
      return
    }
    console.log('提交报销单:', values, '总金额:', totalAmount)
    toast.success('报销单已提交审批')
    router.push('/expense/my-expenses')
  }

  return (
    <div className="space-y-6">
      <PageHeader title="新建报销单" description="填写报销信息并提交审批">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回
        </Button>
      </PageHeader>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">基本信息</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="title">标题</Label>
                <Input
                  id="title"
                  placeholder="请输入报销标题"
                  {...form.register('title', { required: '请填写标题' })}
                />
                {form.formState.errors.title && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.title.message}
                  </p>
                )}
              </div>
              <div className="grid gap-2">
                <Label>报销类型</Label>
                <Select
                  value={form.watch('type')}
                  onValueChange={(value) =>
                    form.setValue('type', value as ExpenseType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="请选择报销类型" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(ExpenseTypeLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2 grid gap-2">
                <Label htmlFor="remark">备注</Label>
                <Textarea
                  id="remark"
                  placeholder="请输入备注信息（可选）"
                  rows={3}
                  {...form.register('remark')}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">费用明细</CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append({ ...defaultItem })}
            >
              <Plus className="mr-1 h-4 w-4" />
              添加行
            </Button>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[140px]">日期</TableHead>
                    <TableHead className="w-[130px]">类型</TableHead>
                    <TableHead>说明</TableHead>
                    <TableHead className="w-[130px]">金额</TableHead>
                    <TableHead className="w-[140px]">发票号</TableHead>
                    <TableHead className="w-[60px]">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => (
                    <TableRow key={field.id}>
                      <TableCell>
                        <Input
                          type="date"
                          {...form.register(`items.${index}.date`)}
                        />
                      </TableCell>
                      <TableCell>
                        <Select
                          value={form.watch(`items.${index}.type`)}
                          onValueChange={(value) =>
                            form.setValue(
                              `items.${index}.type`,
                              value as ExpenseType
                            )
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(ExpenseTypeLabels).map(
                              ([value, label]) => (
                                <SelectItem key={value} value={value}>
                                  {label}
                                </SelectItem>
                              )
                            )}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          placeholder="费用说明"
                          {...form.register(`items.${index}.description`)}
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                          {...form.register(`items.${index}.amount`, {
                            valueAsNumber: true,
                          })}
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          placeholder="发票号"
                          {...form.register(`items.${index}.invoiceNumber`)}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          disabled={fields.length <= 1}
                          onClick={() => remove(index)}
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={3} className="text-right font-medium">
                      合计
                    </TableCell>
                    <TableCell colSpan={3}>
                      <AmountDisplay value={totalAmount} className="font-bold" />
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Button type="button" variant="outline" onClick={handleSaveDraft}>
            <Save className="mr-2 h-4 w-4" />
            保存草稿
          </Button>
          <Button type="submit">
            <Send className="mr-2 h-4 w-4" />
            提交审批
          </Button>
        </div>
      </form>
    </div>
  )
}
