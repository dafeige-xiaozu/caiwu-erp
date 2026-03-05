'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { Badge } from '@/components/ui/badge'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { Customer } from '@/types'
import { Plus, Eye, Pencil } from 'lucide-react'
import Link from 'next/link'

const columns: ColumnDef<Customer>[] = [
  {
    accessorKey: 'code',
    header: '客户编码',
  },
  {
    accessorKey: 'name',
    header: '客户名称',
  },
  {
    accessorKey: 'contactPerson',
    header: '联系人',
  },
  {
    accessorKey: 'phone',
    header: '电话',
  },
  {
    accessorKey: 'creditLimit',
    header: '信用额度',
    cell: ({ row }) => <AmountDisplay value={row.original.creditLimit} />,
  },
  {
    accessorKey: 'paymentTermDays',
    header: '账期',
    cell: ({ row }) => `${row.original.paymentTermDays}天`,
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
          <Link href={`/receivable-payable/customers/${row.original.id}`}>
            <Eye className="h-4 w-4" />
          </Link>
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
          <Link href={`/receivable-payable/customers/${row.original.id}/edit`}>
            <Pencil className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    ),
  },
]

export default function CustomersPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<Customer>('customers'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="客户档案" description="管理客户信息，维护客户资料">
        <Button asChild>
          <Link href="/receivable-payable/customers/new">
            <Plus className="mr-2 h-4 w-4" />
            新增客户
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
          searchPlaceholder="搜索客户名称..."
        />
      )}
    </div>
  )
}
