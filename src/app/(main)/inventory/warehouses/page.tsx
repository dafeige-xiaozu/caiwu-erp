'use client'

import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Switch } from '@/components/ui/switch'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { Warehouse } from '@/types'
import { Plus, Pencil } from 'lucide-react'

const warehouseFormSchema = z.object({
  code: z.string().min(1, '请输入仓库编码'),
  name: z.string().min(1, '请输入仓库名称'),
  address: z.string().min(1, '请输入地址'),
  manager: z.string().min(1, '请输入管理员'),
  phone: z.string().min(1, '请输入电话'),
  enabled: z.boolean(),
  remark: z.string().optional(),
})

type WarehouseFormValues = z.infer<typeof warehouseFormSchema>

export default function WarehousesPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const { data, isLoading, refetch } = useMockQuery(
    () => db.getAll<Warehouse>('warehouses'),
    []
  )

  const form = useForm<WarehouseFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(warehouseFormSchema) as any,
    defaultValues: {
      code: '',
      name: '',
      address: '',
      manager: '',
      phone: '',
      enabled: true,
      remark: '',
    },
  })

  const { mutate: createWarehouse, isLoading: isCreating } = useMockMutation(
    (values: WarehouseFormValues) =>
      db.create<Warehouse>('warehouses', {
        ...values,
        id: `w${Date.now()}`,
        remark: values.remark || undefined,
      }),
    {
      onSuccess: () => {
        setDialogOpen(false)
        form.reset()
        refetch()
      },
    }
  )

  const { mutate: updateWarehouse, isLoading: isUpdating } = useMockMutation(
    (values: WarehouseFormValues) =>
      db.update<Warehouse>('warehouses', editingId!, {
        ...values,
        remark: values.remark || undefined,
      }),
    {
      onSuccess: () => {
        setDialogOpen(false)
        setEditingId(null)
        form.reset()
        refetch()
      },
    }
  )

  const handleAdd = () => {
    setEditingId(null)
    form.reset({
      code: '',
      name: '',
      address: '',
      manager: '',
      phone: '',
      enabled: true,
      remark: '',
    })
    setDialogOpen(true)
  }

  const handleEdit = (warehouse: Warehouse) => {
    setEditingId(warehouse.id)
    form.reset({
      code: warehouse.code,
      name: warehouse.name,
      address: warehouse.address,
      manager: warehouse.manager,
      phone: warehouse.phone,
      enabled: warehouse.enabled,
      remark: warehouse.remark || '',
    })
    setDialogOpen(true)
  }

  const onSubmit = (values: WarehouseFormValues) => {
    if (editingId) {
      updateWarehouse(values)
    } else {
      createWarehouse(values)
    }
  }

  const columns: ColumnDef<Warehouse>[] = [
    {
      accessorKey: 'code',
      header: '编码',
    },
    {
      accessorKey: 'name',
      header: '名称',
    },
    {
      accessorKey: 'address',
      header: '地址',
    },
    {
      accessorKey: 'manager',
      header: '管理员',
    },
    {
      accessorKey: 'phone',
      header: '电话',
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
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => handleEdit(row.original)}
        >
          <Pencil className="h-4 w-4" />
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="仓库设置" description="管理仓库基础信息">
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" />
          新增仓库
        </Button>
      </PageHeader>

      {isLoading ? (
        <TableSkeleton rows={3} columns={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          searchKey="name"
          searchPlaceholder="搜索仓库名称..."
        />
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingId ? '编辑仓库' : '新增仓库'}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>仓库编码</FormLabel>
                      <FormControl>
                        <Input placeholder="如 W004" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>仓库名称</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入仓库名称" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>地址</FormLabel>
                    <FormControl>
                      <Input placeholder="请输入仓库地址" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="manager"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>管理员</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入管理员" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>电话</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入电话" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="enabled"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2">
                    <FormLabel>启用状态</FormLabel>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  取消
                </Button>
                <Button type="submit" disabled={isCreating || isUpdating}>
                  {isCreating || isUpdating ? '保存中...' : '保存'}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
