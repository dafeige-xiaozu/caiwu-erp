'use client'

import { useState, useMemo } from 'react'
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
import { SalesOrder, Warehouse, OutboundRecord, OutboundItem, OrderStatus } from '@/types'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface OutboundLineItem {
  id: string
  materialId: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  quantity: number
  unitPrice: number
  amount: number
  batchNumber: string
}

export default function NewSalesOutboundPage() {
  const router = useRouter()
  const [selectedOrderId, setSelectedOrderId] = useState('')
  const [warehouseId, setWarehouseId] = useState('')
  const [outboundDate, setOutboundDate] = useState(new Date().toISOString().split('T')[0])
  const [remark, setRemark] = useState('')

  const { data: ordersData } = useMockQuery(
    async () => {
      const result = await db.getAll<SalesOrder>('salesOrders')
      return {
        ...result,
        data: result.data.filter(o => o.status === OrderStatus.APPROVED || o.status === OrderStatus.COMPLETED),
      }
    },
    []
  )

  const { data: warehousesData } = useMockQuery(
    () => db.getAll<Warehouse>('warehouses'),
    []
  )

  const orders = ordersData?.data ?? []
  const warehouses = warehousesData?.data ?? []

  const selectedOrder = orders.find(o => o.id === selectedOrderId)

  const derivedLines = useMemo(() => {
    if (!selectedOrder) return []
    return selectedOrder.items.map(item => ({
      id: `obi_${item.id}`,
      materialId: item.materialId,
      materialCode: item.materialCode,
      materialName: item.materialName,
      specification: item.specification,
      unit: item.unit,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      amount: item.amount,
      batchNumber: '',
    }))
  }, [selectedOrder])

  const [lines, setLines] = useState<OutboundLineItem[]>([])
  const [linesInitialized, setLinesInitialized] = useState<string | null>(null)

  if (selectedOrderId && selectedOrderId !== linesInitialized && derivedLines.length > 0) {
    setLines(derivedLines)
    setLinesInitialized(selectedOrderId)
  }
  if (!selectedOrderId && linesInitialized) {
    setLines([])
    setLinesInitialized(null)
  }

  const updateLine = (id: string, field: keyof OutboundLineItem, value: string | number) => {
    setLines(prev =>
      prev.map(l => {
        if (l.id !== id) return l
        const updated = { ...l, [field]: value }
        if (field === 'quantity' || field === 'unitPrice') {
          updated.amount = updated.quantity * updated.unitPrice
        }
        return updated
      })
    )
  }

  const totalAmount = lines.reduce((sum, l) => sum + l.amount, 0)

  const { mutate, isLoading } = useMockMutation(
    () => {
      const warehouse = warehouses.find(w => w.id === warehouseId)
      const items: OutboundItem[] = lines.map(l => ({
        id: l.id,
        materialId: l.materialId,
        materialCode: l.materialCode,
        materialName: l.materialName,
        specification: l.specification,
        unit: l.unit,
        quantity: l.quantity,
        unitPrice: l.unitPrice,
        amount: l.amount,
        batchNumber: l.batchNumber,
      }))
      return db.create<OutboundRecord>('outboundRecords', {
        id: `ob${Date.now()}`,
        outboundNumber: `OB-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
        relatedOrderId: selectedOrderId,
        relatedOrderNumber: selectedOrder?.orderNumber ?? '',
        customerId: selectedOrder?.customerId ?? '',
        customerName: selectedOrder?.customerName ?? '',
        warehouseId,
        warehouseName: warehouse?.name ?? '',
        items,
        totalAmount,
        outboundDate,
        createdBy: '当前用户',
        remark: remark || undefined,
        createdAt: new Date().toISOString(),
      })
    },
    {
      onSuccess: () => {
        router.push('/inventory/sales-outbound')
      },
    }
  )

  const canSubmit = selectedOrderId && warehouseId && outboundDate && lines.length > 0

  return (
    <div className="space-y-6">
      <PageHeader title="新增出库单" description="根据销售订单创建出库单">
        <Button variant="outline" asChild>
          <Link href="/inventory/sales-outbound">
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
              <Label>销售订单</Label>
              <Select value={selectedOrderId} onValueChange={setSelectedOrderId}>
                <SelectTrigger>
                  <SelectValue placeholder="请选择销售订单" />
                </SelectTrigger>
                <SelectContent>
                  {orders.map(o => (
                    <SelectItem key={o.id} value={o.id}>
                      {o.orderNumber} - {o.customerName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>出库仓库</Label>
              <Select value={warehouseId} onValueChange={setWarehouseId}>
                <SelectTrigger>
                  <SelectValue placeholder="请选择仓库" />
                </SelectTrigger>
                <SelectContent>
                  {warehouses.filter(w => w.enabled).map(w => (
                    <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>出库日期</Label>
              <Input type="date" value={outboundDate} onChange={e => setOutboundDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>备注</Label>
              <Textarea placeholder="请输入备注" value={remark} onChange={e => setRemark(e.target.value)} className="h-9 min-h-9 resize-none" />
            </div>
          </div>
          {selectedOrder && (
            <div className="mt-3 text-sm text-muted-foreground">
              客户：{selectedOrder.customerName}
            </div>
          )}
        </CardContent>
      </Card>

      {lines.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">出库明细</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>物料编码</TableHead>
                    <TableHead>物料名称</TableHead>
                    <TableHead>规格</TableHead>
                    <TableHead>单位</TableHead>
                    <TableHead className="w-[90px]">数量</TableHead>
                    <TableHead className="text-right">单价</TableHead>
                    <TableHead className="text-right">金额</TableHead>
                    <TableHead className="w-[130px]">批次号</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lines.map(line => (
                    <TableRow key={line.id}>
                      <TableCell className="text-sm">{line.materialCode}</TableCell>
                      <TableCell className="text-sm">{line.materialName}</TableCell>
                      <TableCell className="text-sm">{line.specification}</TableCell>
                      <TableCell className="text-sm">{line.unit}</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          className="h-8"
                          min={1}
                          value={line.quantity}
                          onChange={e => updateLine(line.id, 'quantity', Number(e.target.value))}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <AmountDisplay value={line.unitPrice} />
                      </TableCell>
                      <TableCell className="text-right">
                        <AmountDisplay value={line.amount} />
                      </TableCell>
                      <TableCell>
                        <Input
                          className="h-8"
                          placeholder="批次号"
                          value={line.batchNumber}
                          onChange={e => updateLine(line.id, 'batchNumber', e.target.value)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="mt-4 flex justify-end">
              <div className="text-sm font-medium">
                金额合计：<AmountDisplay value={totalAmount} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end gap-4">
        <Button variant="outline" asChild>
          <Link href="/inventory/sales-outbound">取消</Link>
        </Button>
        <Button disabled={!canSubmit || isLoading} onClick={() => mutate(undefined as never)}>
          {isLoading ? '保存中...' : '保存'}
        </Button>
      </div>
    </div>
  )
}
