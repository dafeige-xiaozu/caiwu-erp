'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Warehouse, StockRecord, StocktakingSheet, StocktakingItem } from '@/types'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NewStocktakingPage() {
  const router = useRouter()
  const [warehouseId, setWarehouseId] = useState('')
  const [planDate, setPlanDate] = useState(new Date().toISOString().split('T')[0])

  const { data: warehousesData } = useMockQuery(
    () => db.getAll<Warehouse>('warehouses'),
    []
  )

  const { data: stockData } = useMockQuery(
    () => db.getAll<StockRecord>('stockRecords', undefined, { page: 1, pageSize: 1000 }),
    []
  )

  const warehouses = warehousesData?.data ?? []

  const warehouseStock = useMemo(() => {
    if (!warehouseId) return []
    return (stockData?.data ?? []).filter(s => s.warehouseId === warehouseId)
  }, [warehouseId, stockData])

  const derivedItems = useMemo(() => {
    return warehouseStock.map(s => ({
      id: `sti_${s.id}`,
      materialId: s.materialId,
      materialCode: s.materialCode,
      materialName: s.materialName,
      systemQuantity: s.quantity,
      actualQuantity: s.quantity,
      difference: 0,
      unit: s.unit,
    }))
  }, [warehouseStock])

  const [items, setItems] = useState<(StocktakingItem & { unit: string })[]>([])
  const [itemsInitialized, setItemsInitialized] = useState<string | null>(null)

  if (warehouseId && warehouseId !== itemsInitialized && derivedItems.length > 0) {
    setItems(derivedItems)
    setItemsInitialized(warehouseId)
  }
  if (!warehouseId && itemsInitialized) {
    setItems([])
    setItemsInitialized(null)
  }

  const updateActualQuantity = (id: string, value: number) => {
    setItems(prev =>
      prev.map(item => {
        if (item.id !== id) return item
        return {
          ...item,
          actualQuantity: value,
          difference: value - item.systemQuantity,
        }
      })
    )
  }

  const { mutate, isLoading } = useMockMutation(
    () => {
      const warehouse = warehouses.find(w => w.id === warehouseId)
      const sheetItems: StocktakingItem[] = items.map(item => ({
        id: item.id,
        materialId: item.materialId,
        materialCode: item.materialCode,
        materialName: item.materialName,
        systemQuantity: item.systemQuantity,
        actualQuantity: item.actualQuantity,
        difference: item.difference,
      }))
      return db.create<StocktakingSheet>('stocktakingSheets', {
        id: `st${Date.now()}`,
        sheetNumber: `ST-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
        warehouseId,
        warehouseName: warehouse?.name ?? '',
        planDate,
        status: 'draft',
        items: sheetItems,
        createdBy: '当前用户',
        createdAt: new Date().toISOString(),
      })
    },
    {
      onSuccess: () => {
        router.push('/inventory/stocktaking')
      },
    }
  )

  const canSubmit = warehouseId && planDate && items.length > 0

  const totalDiff = items.reduce((sum, item) => sum + Math.abs(item.difference), 0)

  return (
    <div className="space-y-6">
      <PageHeader title="新增盘点单" description="选择仓库后自动加载库存数据">
        <Button variant="outline" asChild>
          <Link href="/inventory/stocktaking">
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label>盘点仓库</Label>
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
              <Label>计划日期</Label>
              <Input type="date" value={planDate} onChange={e => setPlanDate(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      {items.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">盘点明细</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>物料编码</TableHead>
                    <TableHead>物料名称</TableHead>
                    <TableHead>单位</TableHead>
                    <TableHead className="text-right">系统数量</TableHead>
                    <TableHead className="w-[120px]">实盘数量</TableHead>
                    <TableHead className="text-right">差异</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map(item => (
                    <TableRow key={item.id}>
                      <TableCell className="text-sm">{item.materialCode}</TableCell>
                      <TableCell className="text-sm">{item.materialName}</TableCell>
                      <TableCell className="text-sm">{item.unit}</TableCell>
                      <TableCell className="text-right">{item.systemQuantity}</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          className="h-8"
                          min={0}
                          value={item.actualQuantity}
                          onChange={e => updateActualQuantity(item.id, Number(e.target.value))}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={
                          item.difference < 0 ? 'font-medium text-destructive' :
                          item.difference > 0 ? 'font-medium text-green-600' :
                          ''
                        }>
                          {item.difference > 0 ? '+' : ''}{item.difference}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="mt-4 flex justify-end text-sm text-muted-foreground">
              差异绝对值合计：{totalDiff}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end gap-4">
        <Button variant="outline" asChild>
          <Link href="/inventory/stocktaking">取消</Link>
        </Button>
        <Button disabled={!canSubmit || isLoading} onClick={() => mutate(undefined as never)}>
          {isLoading ? '保存中...' : '保存盘点单'}
        </Button>
      </div>
    </div>
  )
}
