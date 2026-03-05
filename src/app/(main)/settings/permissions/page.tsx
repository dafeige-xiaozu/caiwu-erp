'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { db } from '@/mock'
import { User, RoleLabels, Role } from '@/types'

const roleVariantMap: Record<Role, 'default' | 'secondary' | 'outline'> = {
  [Role.ADMIN]: 'default',
  [Role.FINANCE_MANAGER]: 'default',
  [Role.ACCOUNTANT]: 'secondary',
  [Role.CASHIER]: 'secondary',
  [Role.EMPLOYEE]: 'outline',
}

const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'username',
    header: '用户名',
  },
  {
    accessorKey: 'name',
    header: '姓名',
  },
  {
    accessorKey: 'role',
    header: '角色',
    cell: ({ row }) => (
      <Badge variant={roleVariantMap[row.original.role]}>
        {RoleLabels[row.original.role]}
      </Badge>
    ),
  },
  {
    accessorKey: 'department',
    header: '部门',
  },
  {
    accessorKey: 'email',
    header: '邮箱',
  },
  {
    accessorKey: 'phone',
    header: '电话',
  },
]

export default function PermissionsPage() {
  const { data, isLoading } = useMockQuery(
    () => db.getAll<User>('users'),
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="用户权限" description="管理系统用户及其角色权限" />

      {isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="name"
          searchPlaceholder="搜索姓名..."
        />
      )}
    </div>
  )
}
