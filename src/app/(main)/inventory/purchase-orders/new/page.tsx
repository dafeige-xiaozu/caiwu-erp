'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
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
} from '@/components/ui/table'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Supplier, Material, PurchaseOrder, OrderItem, OrderStatus } from '@/types'
import { TAX_RATES } from '@/lib/constants'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'
import Link from 'next/link'

interface LineItem {
  id: string
  materialId: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  quantity: number
  unitPrice: number
  taxRate: number
}

function calcLine(item: LineItem) {
  const amount = item.quantity * item.unitPrice
  const taxAmount = amount * item.taxRate
  const totalAmount = amount + taxAmount
  return { amount, taxAmount, totalAmount }
}

export default function NewPurchaseOrderPage() {
  const router = useRouter()
  const [supplierId, setSupplierId] = useState('')
  const [orderDate, setOrderDate] = useState(new Date().toISOString().split('T')[0])
  const [expectedDate, setExpectedDate] = useState('')
  const [remark, setRemark] = useState('')
  const [lines, setLines] = useState<LineItem[]>([])

  const { data: suppliersData } = useMockQuery(
    () => db.getAll<Supplier>('suppliers'),
    []
  )

  const { data: materialsData } = useMockQuery(
    () => db.getAll<Material>('materials'),
    []
  )

  const suppliers = suppliersData?.data ?? []
  const materials = materialsData?.data ?? []

  const addLine = () => {
    setLines(prev => [
      ...prev,
      {
        id: `line_${Date.now()}`,
        materialId: '',
        materialCode: '',
        materialName: '',
        specification: '',
        unit: '',
        quantity: 1,
        unitPrice: 0,
        taxRate: 0.13,
      },
    ])
  }

  const removeLine = (id: string) => {
    setLines(prev => prev.filter(l => l.id !== id))
  }

  const updateLine = (id: string, field: keyof LineItem, value: string | number) => {
    setLines(prev =>
      prev.map(l => {
        if (l.id !== id) return l
        if (field === 'materialId') {
          const mat = materials.find(m => m.id === value)
          if (mat) {
            return {
              ...l,
              materialId: mat.id,
              materialCode: mat.code,
              materialName: mat.name,
              specification: mat.specification,
              unit: mat.unit,
            }
          }
        }
        return { ...l, [field]: value }
      })
    )
  }

  const totalAmount = lines.reduce((sum, l) => sum + calcLine(l).amount, 0)
  const totalTax = lines.reduce((sum, l) => sum + calcLine(l).taxAmount, 0)
  const grandTotal = totalAmount + totalTax

  const { mutate, isLoading } = useMockMutation(
    (status: OrderStatus) => {
      const supplier = suppliers.find(s => s.id === supplierId)
      const items: OrderItem[] = lines.map(l => {
        const c = calcLine(l)
        return {
          id: l.id,
          materialId: l.materialId,
          materialCode: l.materialCode,
          materialName: l.materialName,
          specification: l.specification,
          unit: l.unit,
          quantity: l.quantity,
          unitPrice: l.unitPrice,
          amount: c.amount,
          taxRate: l.taxRate,
          taxAmount: c.taxAmount,
          totalAmount: c.totalAmount,
        }
      })
      return db.create<PurchaseOrder>('purchaseOrders', {
        id: `po${Date.now()}`,
        orderNumber: `PO-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
        supplierId,
        supplierName: supplier?.name ?? '',
        items,
        totalAmount,
        taxAmount: totalTax,
        grandTotal,
        status,
        orderDate,
        expectedDate,
        createdBy: '当前用户',
        remark: remark || undefined,
        createdAt: new Date().toISOString(),
      })
    },
    {
      onSuccess: () => {
        router.push('/inventory/purchase-orders')
      },
    }
  )

  const canSubmit = supplierId && orderDate && lines.length > 0 && lines.every(l => l.materialId && l.quantity > 0)

  return (
    <div className="space-y-6">
      <PageHeader title="新增采购订单" description="创建采购订单">
        <Button variant="outline" asChild>
          <Link href="/inventory/purchase-orders">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label>供应商</Label>
              <Select value={supplierId} onValueChange={setSupplierId}>
                <SelectTrigger>
                  <SelectValue placeholder="请选择供应商" />
                </SelectTrigger>
                <SelectContent>
                  {suppliers.map(s => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>订单日期</Label>
              <Input type="date" value={orderDate} onChange={e => setOrderDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>预计到货日期</Label>
              <Input type="date" value={expectedDate} onChange={e => setExpectedDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>备注</Label>
              <Textarea placeholder="请输入备注" value={remark} onChange={e => setRemark(e.target.value)} className="h-9 min-h-9 resize-none" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">订单明细</CardTitle>
          <Button size="sm" onClick={addLine}>
            <Plus className="mr-1 h-4 w-4" />
            添加行
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[180px]">物料</TableHead>
                  <TableHead>规格</TableHead>
                  <TableHead>单位</TableHead>
                  <TableHead className="w-[100px]">数量</TableHead>
                  <TableHead className="w-[120px]">单价</TableHead>
                  <TableHead className="w-[100px]">税率</TableHead>
                  <TableHead className="text-right">金额</TableHead>
                  <TableHead className="text-right">税额</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                      请点击&ldquo;添加行&rdquo;添加采购明细
                    </TableCell>
                  </TableRow>
                ) : (
                  lines.map(line => {
                    const c = calcLine(line)
                    return (
                      <TableRow key={line.id}>
                        <TableCell>
                          <Select
                            value={line.materialId}
                            onValueChange={v => updateLine(line.id, 'materialId', v)}
                          >
                            <SelectTrigger className="h-8">
                              <SelectValue placeholder="选择物料" />
                            </SelectTrigger>
                            <SelectContent>
                              {materials.map(m => (
                                <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-sm">{line.specification || '-'}</TableCell>
                        <TableCell className="text-sm">{line.unit || '-'}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            className="h-8"
                            min={1}
                            value={line.quantity}
                            onChange={e => updateLine(line.id, 'quantity', Number(e.target.value))}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            className="h-8"
                            step="0.01"
                            min={0}
                            value={line.unitPrice}
                            onChange={e => updateLine(line.id, 'unitPrice', Number(e.target.value))}
                          />
                        </TableCell>
                        <TableCell>
                          <Select
                            value={String(line.taxRate)}
                            onValueChange={v => updateLine(line.id, 'taxRate', Number(v))}
                          >
                            <SelectTrigger className="h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {TAX_RATES.map(t => (
                                <SelectItem key={t.value} value={String(t.value)}>{t.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-right">
                          <AmountDisplay value={c.amount} />
                        </TableCell>
                        <TableCell className="text-right">
                          <AmountDisplay value={c.taxAmount} />
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeLine(line.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>

          {lines.length > 0 && (
            <div className="mt-4 flex justify-end">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between gap-8">
                  <span className="text-muted-foreground">金额合计：</span>
                  <AmountDisplay value={totalAmount} />
                </div>
                <div className="flex justify-between gap-8">
                  <span className="text-muted-foreground">税额合计：</span>
                  <AmountDisplay value={totalTax} />
                </div>
                <div className="flex justify-between gap-8 font-medium text-base border-t pt-1">
                  <span>价税合计：</span>
                  <AmountDisplay value={grandTotal} />
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button variant="outline" asChild>
          <Link href="/inventory/purchase-orders">取消</Link>
        </Button>
        <Button
          variant="secondary"
          disabled={!canSubmit || isLoading}
          onClick={() => mutate(OrderStatus.DRAFT)}
        >
          保存草稿
        </Button>
        <Button
          disabled={!canSubmit || isLoading}
          onClick={() => mutate(OrderStatus.PENDING)}
        >
          {isLoading ? '提交中...' : '提交审批'}
        </Button>
      </div>
    </div>
  )
}
