'use client'

import { use } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { Material, StockRecord } from '@/types'
import { MATERIAL_CATEGORIES, UNITS } from '@/lib/constants'
import { formatDate } from '@/lib/format'
import { ArrowLeft, Pencil } from 'lucide-react'
import Link from 'next/link'

const categoryMap = Object.fromEntries(MATERIAL_CATEGORIES.map(c => [c.value, c.label]))
const unitMap = Object.fromEntries(UNITS.map(u => [u.value, u.label]))

const stockColumns: ColumnDef<StockRecord>[] = [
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

export default function MaterialDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: material, isLoading } = useMockQuery(
    () => db.getById<Material>('materials', id),
    [id]
  )

  const { data: stockData, isLoading: stockLoading } = useMockQuery(
    async () => {
      const result = await db.getAll<StockRecord>('stockRecords')
      return {
        ...result,
        data: result.data.filter(s => s.materialId === id),
      }
    },
    [id]
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="物料详情" />
        <TableSkeleton rows={3} columns={4} />
      </div>
    )
  }

  if (!material) {
    return (
      <div className="space-y-6">
        <PageHeader title="物料详情">
          <Button variant="outline" asChild>
            <Link href="/inventory/materials">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回列表
            </Link>
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            未找到该物料信息
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="物料详情" description={material.name}>
        <Button variant="outline" asChild>
          <Link href="/inventory/materials">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
        <Button asChild>
          <Link href={`/inventory/materials/${id}/edit`}>
            <Pencil className="mr-2 h-4 w-4" />
            编辑
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">基本信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">物料编码</dt>
                <dd className="font-medium">{material.code}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">物料名称</dt>
                <dd className="font-medium">{material.name}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">分类</dt>
                <dd className="font-medium">{categoryMap[material.category] || material.category}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">规格</dt>
                <dd className="font-medium">{material.specification}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">单位</dt>
                <dd className="font-medium">{unitMap[material.unit] || material.unit}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">条码</dt>
                <dd className="font-medium">{material.barcode || '-'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">状态</dt>
                <dd>
                  <Badge variant={material.enabled ? 'default' : 'secondary'}>
                    {material.enabled ? '启用' : '停用'}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">创建日期</dt>
                <dd className="font-medium">{formatDate(material.createdAt)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">库存设置</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">最低库存</dt>
                <dd className="font-medium">{material.minStock}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">最高库存</dt>
                <dd className="font-medium">{material.maxStock}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {material.remark && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">备注</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{material.remark}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">库存信息</CardTitle>
        </CardHeader>
        <CardContent>
          {stockLoading ? (
            <TableSkeleton rows={3} columns={6} />
          ) : (
            <DataTable
              columns={stockColumns}
              data={stockData?.data ?? []}
              searchKey="warehouseName"
              searchPlaceholder="搜索仓库..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
