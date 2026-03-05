'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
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
  TableFooter,
} from '@/components/ui/table'
import { PageHeader } from '@/components/shared/page-header'
import { db } from '@/mock'
import { InvoiceType, InvoiceTypeLabels, InvoiceStatus, InvoiceItem, OutputInvoice } from '@/types'
import { TAX_RATES } from '@/lib/constants'
import { formatAmount } from '@/lib/format'
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface InvoiceLineItem {
  id: string
  name: string
  specification: string
  unit: string
  quantity: number
  unitPrice: number
  taxRate: number
}

function calcAmount(item: InvoiceLineItem) {
  return item.quantity * item.unitPrice
}

function calcTaxAmount(item: InvoiceLineItem) {
  return calcAmount(item) * item.taxRate
}

let lineIdCounter = 0

const emptyLine = (): InvoiceLineItem => ({
  id: `item_${++lineIdCounter}`,
  name: '',
  specification: '',
  unit: '',
  quantity: 0,
  unitPrice: 0,
  taxRate: 0.13,
})

export default function NewOutputInvoicePage() {
  const router = useRouter()
  const idRef = useRef(0)

  const [invoiceType, setInvoiceType] = useState<InvoiceType>(InvoiceType.VAT_SPECIAL)
  const [buyerName, setBuyerName] = useState('')
  const [buyerTaxNumber, setBuyerTaxNumber] = useState('')
  const [items, setItems] = useState<InvoiceLineItem[]>([emptyLine()])

  const totalAmount = items.reduce((sum, item) => sum + calcAmount(item), 0)
  const totalTaxAmount = items.reduce((sum, item) => sum + calcTaxAmount(item), 0)
  const totalWithTax = totalAmount + totalTaxAmount

  const addLine = () => {
    setItems([...items, emptyLine()])
  }

  const removeLine = (index: number) => {
    if (items.length <= 1) return
    setItems(items.filter((_, i) => i !== index))
  }

  const updateLine = (index: number, field: keyof InvoiceLineItem, value: string | number) => {
    const newItems = [...items]
    newItems[index] = { ...newItems[index], [field]: value }
    setItems(newItems)
  }

  const handleSave = async () => {
    const invoiceItems: InvoiceItem[] = items.map((item) => ({
      id: item.id,
      name: item.name,
      specification: item.specification,
      unit: item.unit,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      amount: calcAmount(item),
      taxRate: item.taxRate,
      taxAmount: calcTaxAmount(item),
    }))

    const genId = ++idRef.current
    const newInvoice: OutputInvoice = {
      id: `oi_${genId}`,
      invoiceNumber: String(10000000 + genId),
      invoiceCode: '3200221130',
      type: invoiceType,
      buyerName,
      buyerTaxNumber,
      amount: totalAmount,
      taxRate: items[0]?.taxRate ?? 0.13,
      taxAmount: totalTaxAmount,
      totalAmount: totalWithTax,
      invoiceDate: new Date().toISOString().split('T')[0],
      status: InvoiceStatus.NORMAL,
      items: invoiceItems,
      createdBy: '张会计',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    }

    await db.create('outputInvoices', newInvoice)
    router.push('/tax/output-invoices')
  }

  return (
    <div className="space-y-6">
      <PageHeader title="开具发票" description="填写发票信息并保存">
        <Button variant="outline" asChild>
          <Link href="/tax/output-invoices">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">发票基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>发票类型</Label>
              <Select value={invoiceType} onValueChange={(v) => setInvoiceType(v as InvoiceType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(InvoiceTypeLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>购方名称</Label>
              <Input
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="请输入购方名称"
              />
            </div>
            <div className="space-y-2">
              <Label>购方税号</Label>
              <Input
                value={buyerTaxNumber}
                onChange={(e) => setBuyerTaxNumber(e.target.value)}
                placeholder="请输入购方税号"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">发票明细</CardTitle>
          <Button variant="outline" size="sm" onClick={addLine}>
            <Plus className="mr-2 h-4 w-4" />
            添加行
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">序号</TableHead>
                  <TableHead>商品名称</TableHead>
                  <TableHead>规格</TableHead>
                  <TableHead>单位</TableHead>
                  <TableHead className="w-[100px]">数量</TableHead>
                  <TableHead className="w-[120px]">单价</TableHead>
                  <TableHead className="w-[120px]">金额</TableHead>
                  <TableHead className="w-[100px]">税率</TableHead>
                  <TableHead className="w-[120px]">税额</TableHead>
                  <TableHead className="w-[50px]">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item, index) => (
                  <TableRow key={item.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <Input
                        value={item.name}
                        onChange={(e) => updateLine(index, 'name', e.target.value)}
                        placeholder="商品名称"
                        className="h-8"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={item.specification}
                        onChange={(e) => updateLine(index, 'specification', e.target.value)}
                        placeholder="规格"
                        className="h-8"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={item.unit}
                        onChange={(e) => updateLine(index, 'unit', e.target.value)}
                        placeholder="单位"
                        className="h-8"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={item.quantity || ''}
                        onChange={(e) => updateLine(index, 'quantity', Number(e.target.value))}
                        className="h-8"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={item.unitPrice || ''}
                        onChange={(e) => updateLine(index, 'unitPrice', Number(e.target.value))}
                        className="h-8"
                      />
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatAmount(calcAmount(item))}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={String(item.taxRate)}
                        onValueChange={(v) => updateLine(index, 'taxRate', Number(v))}
                      >
                        <SelectTrigger className="h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TAX_RATES.map((rate) => (
                            <SelectItem key={rate.value} value={String(rate.value)}>
                              {rate.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatAmount(calcTaxAmount(item))}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => removeLine(index)}
                        disabled={items.length <= 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={6} className="text-right font-medium">
                    合计
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {formatAmount(totalAmount)}
                  </TableCell>
                  <TableCell />
                  <TableCell className="text-right font-semibold tabular-nums">
                    {formatAmount(totalTaxAmount)}
                  </TableCell>
                  <TableCell />
                </TableRow>
              </TableFooter>
            </Table>
          </div>

          <div className="mt-4 flex justify-end">
            <div className="rounded-lg bg-muted/50 px-6 py-3 text-right">
              <p className="text-sm text-muted-foreground">价税合计</p>
              <p className="text-2xl font-bold tabular-nums">
                ¥{formatAmount(totalWithTax)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={!buyerName}>
          <Save className="mr-2 h-4 w-4" />
          保存
        </Button>
      </div>
    </div>
  )
}
