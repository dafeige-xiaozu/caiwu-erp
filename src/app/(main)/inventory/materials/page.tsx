'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { Material } from '@/types'
import { MATERIAL_CATEGORIES, UNITS } from '@/lib/constants'
import { Plus, Eye, Pencil } from 'lucide-react'
import Link from 'next/link'

const categoryMap = Object.fromEntries(MATERIAL_CATEGORIES.map(c => [c.value, c.label]))
const unitMap = Object.fromEntries(UNITS.map(u => [u.value, u.label]))

const columns: ColumnDef<Material>[] = [
  {
    accessorKey: 'code',
    header: '编码',
  },
  {
    accessorKey: 'name',
    header: '名称',
  },
  {
    accessorKey: 'category',
    header: '分类',
    cell: ({ row }) => categoryMap[row.original.category] || row.original.category,
  },
  {
    accessorKey: 'specification',
    header: '规格',
  },
  {
    accessorKey: 'unit',
    header: '单位',
    cell: ({ row }) => unitMap[row.original.unit] || row.original.unit,
  },
  {
    accessorKey: 'minStock',
    header: '最低库存',
  },
  {
    accessorKey: 'enabled',
    header: '状态',
    cell: ({ row }) => (
      <Badge variant={row.original.enabled ? 'default' : 'secondary'}>
        {row.original.enabled ? '启用' : '停用'}
      </Badge>
    ),
  },
  {
    id: 'actions',
    header: '操作',
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
          <Link href={`/inventory/materials/${row.original.id}`}>
            <Eye className="h-4 w-4" />
          </Link>
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
          <Link href={`/inventory/materials/${row.original.id}/edit`}>
            <Pencil className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    ),
  },
]

export default function MaterialsPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<Material>('materials'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="物料档案" description="管理物料基础信息">
        <Button asChild>
          <Link href="/inventory/materials/new">
            <Plus className="mr-2 h-4 w-4" />
            新增物料
          </Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={5} columns={7} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="name"
          searchPlaceholder="搜索物料名称..."
        />
      )}
    </div>
  )
}
