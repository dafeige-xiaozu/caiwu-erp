'use client'

import { useState, useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { StockRecord, Warehouse } from '@/types'
import { MATERIAL_CATEGORIES } from '@/lib/constants'
import { formatDate, formatAmount } from '@/lib/format'

const columns: ColumnDef<StockRecord>[] = [
  {
    accessorKey: 'materialCode',
    header: '物料编码',
  },
  {
    accessorKey: 'materialName',
    header: '名称',
  },
  {
    accessorKey: 'specification',
    header: '规格',
  },
  {
    accessorKey: 'warehouseName',
    header: '仓库',
  },
  {
    accessorKey: 'batchNumber',
    header: '批次号',
  },
  {
    accessorKey: 'productionDate',
    header: '生产日期',
    cell: ({ row }) => formatDate(row.original.productionDate),
  },
  {
    accessorKey: 'expiryDate',
    header: '有效期',
    cell: ({ row }) => formatDate(row.original.expiryDate),
  },
  {
    accessorKey: 'quantity',
    header: '数量',
  },
  {
    accessorKey: 'unitCost',
    header: '单位成本',
    cell: ({ row }) => <AmountDisplay value={row.original.unitCost} />,
  },
  {
    accessorKey: 'totalCost',
    header: '总成本',
    cell: ({ row }) => <AmountDisplay value={row.original.totalCost} />,
  },
]

export default function StockQueryPage() {
  const [warehouseFilter, setWarehouseFilter] = useState<string>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const { data: stockData, isLoading } = useMockQuery(
    () => db.getAll<StockRecord>('stockRecords', undefined, { page: 1, pageSize: 1000 }),
    []
  )

  const { data: warehousesData } = useMockQuery(
    () => db.getAll<Warehouse>('warehouses'),
    []
  )

  const { data: materialsRaw } = useMockQuery(
    async () => {
      const result = await db.getAll<{ id: string; category: string }>('materials', undefined, { page: 1, pageSize: 1000 })
      return result.data
    },
    []
  )

  const warehouses = warehousesData?.data ?? []
  const materialCategoryMap = useMemo(() => {
    const map: Record<string, string> = {}
    ;(materialsRaw ?? []).forEach(m => { map[m.id] = m.category })
    return map
  }, [materialsRaw])

  const filteredData = useMemo(() => {
    let records = stockData?.data ?? []
    if (warehouseFilter !== 'all') {
      records = records.filter(r => r.warehouseId === warehouseFilter)
    }
    if (categoryFilter !== 'all') {
      records = records.filter(r => materialCategoryMap[r.materialId] === categoryFilter)
    }
    return records
  }, [stockData, warehouseFilter, categoryFilter, materialCategoryMap])

  const totalValue = filteredData.reduce((sum, r) => sum + r.totalCost, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="库存查询" description="查询当前库存信息" />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">筛选条件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label>仓库</Label>
              <Select value={warehouseFilter} onValueChange={setWarehouseFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部仓库</SelectItem>
                  {warehouses.map(w => (
                    <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>物料分类</Label>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部分类</SelectItem>
                  {MATERIAL_CATEGORIES.map(c => (
                    <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <TableSkeleton rows={5} columns={8} />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={filteredData}
            searchKey="materialName"
            searchPlaceholder="搜索物料名称..."
          />

          <Card>
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  共 {filteredData.length} 条库存记录
                </span>
                <div className="text-sm font-medium">
                  库存总值：<span className="text-lg">{'\u00A5'}{formatAmount(totalValue)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
