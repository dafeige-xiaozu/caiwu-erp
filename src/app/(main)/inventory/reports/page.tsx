'use client'

import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'

interface InboundSummary {
  id: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  totalQuantity: number
  totalAmount: number
  supplierCount: number
  lastInboundDate: string
}

interface OutboundSummary {
  id: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  totalQuantity: number
  totalAmount: number
  customerCount: number
  lastOutboundDate: string
}

interface StockChangeSummary {
  id: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  beginQuantity: number
  inboundQuantity: number
  outboundQuantity: number
  endQuantity: number
  beginAmount: number
  endAmount: number
}

const inboundData: InboundSummary[] = [
  { id: '1', materialCode: 'M001', materialName: '面粉（特级）', specification: '25kg/袋', unit: '袋', totalQuantity: 200, totalAmount: 30000, supplierCount: 1, lastInboundDate: '2026-01-08' },
  { id: '2', materialCode: 'M002', materialName: '白砂糖', specification: '50kg/袋', unit: '袋', totalQuantity: 100, totalAmount: 20000, supplierCount: 1, lastInboundDate: '2026-01-08' },
  { id: '3', materialCode: 'M005', materialName: '牛奶（纯牛奶）', specification: '250ml*24/箱', unit: '箱', totalQuantity: 50, totalAmount: 2500, supplierCount: 1, lastInboundDate: '2026-01-10' },
]

const outboundData: OutboundSummary[] = [
  { id: '1', materialCode: 'P001', materialName: '奶油蛋糕', specification: '8寸/盒', unit: '盒', totalQuantity: 500, totalAmount: 60000, customerCount: 1, lastOutboundDate: '2026-01-10' },
  { id: '2', materialCode: 'P002', materialName: '手工曲奇饼干', specification: '200g/罐', unit: '罐', totalQuantity: 2000, totalAmount: 60000, customerCount: 1, lastOutboundDate: '2026-01-10' },
]

const stockChangeData: StockChangeSummary[] = [
  { id: '1', materialCode: 'M001', materialName: '面粉（特级）', specification: '25kg/袋', unit: '袋', beginQuantity: 0, inboundQuantity: 200, outboundQuantity: 50, endQuantity: 150, beginAmount: 0, endAmount: 22500 },
  { id: '2', materialCode: 'M002', materialName: '白砂糖', specification: '50kg/袋', unit: '袋', beginQuantity: 0, inboundQuantity: 100, outboundQuantity: 20, endQuantity: 80, beginAmount: 0, endAmount: 16000 },
  { id: '3', materialCode: 'M003', materialName: '食用油（大豆油）', specification: '20L/桶', unit: '桶', beginQuantity: 50, inboundQuantity: 0, outboundQuantity: 5, endQuantity: 45, beginAmount: 9000, endAmount: 8100 },
  { id: '4', materialCode: 'P001', materialName: '奶油蛋糕', specification: '8寸/盒', unit: '盒', beginQuantity: 520, inboundQuantity: 0, outboundQuantity: 500, endQuantity: 20, beginAmount: 62400, endAmount: 2400 },
  { id: '5', materialCode: 'P002', materialName: '手工曲奇饼干', specification: '200g/罐', unit: '罐', beginQuantity: 2300, inboundQuantity: 0, outboundQuantity: 2000, endQuantity: 300, beginAmount: 69000, endAmount: 9000 },
]

const inboundColumns: ColumnDef<InboundSummary>[] = [
  { accessorKey: 'materialCode', header: '物料编码' },
  { accessorKey: 'materialName', header: '物料名称' },
  { accessorKey: 'specification', header: '规格' },
  { accessorKey: 'unit', header: '单位' },
  { accessorKey: 'totalQuantity', header: '入库总数量' },
  { accessorKey: 'totalAmount', header: '入库总金额', cell: ({ row }) => <AmountDisplay value={row.original.totalAmount} /> },
  { accessorKey: 'supplierCount', header: '供应商数' },
  { accessorKey: 'lastInboundDate', header: '最近入库日期' },
]

const outboundColumns: ColumnDef<OutboundSummary>[] = [
  { accessorKey: 'materialCode', header: '物料编码' },
  { accessorKey: 'materialName', header: '物料名称' },
  { accessorKey: 'specification', header: '规格' },
  { accessorKey: 'unit', header: '单位' },
  { accessorKey: 'totalQuantity', header: '出库总数量' },
  { accessorKey: 'totalAmount', header: '出库总金额', cell: ({ row }) => <AmountDisplay value={row.original.totalAmount} /> },
  { accessorKey: 'customerCount', header: '客户数' },
  { accessorKey: 'lastOutboundDate', header: '最近出库日期' },
]

const stockChangeColumns: ColumnDef<StockChangeSummary>[] = [
  { accessorKey: 'materialCode', header: '物料编码' },
  { accessorKey: 'materialName', header: '物料名称' },
  { accessorKey: 'specification', header: '规格' },
  { accessorKey: 'unit', header: '单位' },
  { accessorKey: 'beginQuantity', header: '期初数量' },
  { accessorKey: 'inboundQuantity', header: '入库数量' },
  { accessorKey: 'outboundQuantity', header: '出库数量' },
  { accessorKey: 'endQuantity', header: '期末数量' },
  { accessorKey: 'beginAmount', header: '期初金额', cell: ({ row }) => <AmountDisplay value={row.original.beginAmount} /> },
  { accessorKey: 'endAmount', header: '期末金额', cell: ({ row }) => <AmountDisplay value={row.original.endAmount} /> },
]

export default function InventoryReportsPage() {
  const [tab, setTab] = useState('inbound')

  return (
    <div className="space-y-6">
      <PageHeader title="进销存报表" description="查看入库、出库和库存变动汇总报表" />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="inbound">入库汇总</TabsTrigger>
          <TabsTrigger value="outbound">出库汇总</TabsTrigger>
          <TabsTrigger value="stockChange">库存变动</TabsTrigger>
        </TabsList>

        <TabsContent value="inbound" className="mt-4">
          <DataTable
            columns={inboundColumns}
            data={inboundData}
            searchKey="materialName"
            searchPlaceholder="搜索物料名称..."
          />
        </TabsContent>

        <TabsContent value="outbound" className="mt-4">
          <DataTable
            columns={outboundColumns}
            data={outboundData}
            searchKey="materialName"
            searchPlaceholder="搜索物料名称..."
          />
        </TabsContent>

        <TabsContent value="stockChange" className="mt-4">
          <DataTable
            columns={stockChangeColumns}
            data={stockChangeData}
            searchKey="materialName"
            searchPlaceholder="搜索物料名称..."
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
