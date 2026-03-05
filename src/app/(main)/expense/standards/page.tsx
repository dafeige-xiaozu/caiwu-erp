'use client'

import { useMemo, useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Plus, Pencil, Trash2, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { AmountDisplay } from '@/components/shared/amount-display'
import { ExpenseType, ExpenseTypeLabels, ExpenseStandard } from '@/types'
import { toast } from 'sonner'

const initialStandards: ExpenseStandard[] = [
  { id: 's001', type: ExpenseType.TRAVEL, level: '普通员工', maxAmount: 500, unit: '元/天', description: '住宿费标准' },
  { id: 's002', type: ExpenseType.TRAVEL, level: '部门经理', maxAmount: 800, unit: '元/天', description: '住宿费标准' },
  { id: 's003', type: ExpenseType.TRAVEL, level: '高管', maxAmount: 1200, unit: '元/天', description: '住宿费标准' },
  { id: 's004', type: ExpenseType.ENTERTAINMENT, level: '普通员工', maxAmount: 500, unit: '元/次', description: '招待费标准' },
  { id: 's005', type: ExpenseType.ENTERTAINMENT, level: '部门经理', maxAmount: 2000, unit: '元/次', description: '招待费标准' },
  { id: 's006', type: ExpenseType.TRANSPORT, level: '全部', maxAmount: 200, unit: '元/天', description: '市内交通费标准' },
  { id: 's007', type: ExpenseType.COMMUNICATION, level: '全部', maxAmount: 200, unit: '元/月', description: '话费补贴标准' },
]

interface FormData {
  type: ExpenseType
  level: string
  maxAmount: number
  unit: string
  description: string
}

const defaultForm: FormData = {
  type: ExpenseType.TRAVEL,
  level: '',
  maxAmount: 0,
  unit: '元/天',
  description: '',
}

export default function ExpenseStandardsPage() {
  const [standards, setStandards] = useState<ExpenseStandard[]>(initialStandards)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>({ ...defaultForm })

  const openCreateDialog = () => {
    setEditingId(null)
    setFormData({ ...defaultForm })
    setDialogOpen(true)
  }

  const openEditDialog = (standard: ExpenseStandard) => {
    setEditingId(standard.id)
    setFormData({
      type: standard.type,
      level: standard.level,
      maxAmount: standard.maxAmount,
      unit: standard.unit,
      description: standard.description,
    })
    setDialogOpen(true)
  }

  const handleSave = () => {
    if (!formData.level || !formData.maxAmount) {
      toast.error('请填写完整信息')
      return
    }

    if (editingId) {
      setStandards((prev) =>
        prev.map((s) =>
          s.id === editingId ? { ...s, ...formData } : s
        )
      )
      toast.success('费用标准已更新')
    } else {
      const newStandard: ExpenseStandard = {
        id: `s${Date.now()}`,
        ...formData,
      }
      setStandards((prev) => [...prev, newStandard])
      toast.success('费用标准已添加')
    }
    setDialogOpen(false)
  }

  const handleDelete = (id: string) => {
    setStandards((prev) => prev.filter((s) => s.id !== id))
    toast.success('费用标准已删除')
  }

  const columns = useMemo<ColumnDef<ExpenseStandard>[]>(
    () => [
      {
        accessorKey: 'type',
        header: '费用类型',
        cell: ({ row }) => ExpenseTypeLabels[row.original.type],
      },
      {
        accessorKey: 'level',
        header: '级别',
      },
      {
        accessorKey: 'maxAmount',
        header: '最高限额',
        cell: ({ row }) => <AmountDisplay value={row.original.maxAmount} />,
      },
      {
        accessorKey: 'unit',
        header: '单位',
      },
      {
        accessorKey: 'description',
        header: '说明',
      },
      {
        id: 'actions',
        header: '操作',
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => openEditDialog(row.original)}>
                <Pencil className="mr-2 h-4 w-4" />
                编辑
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDelete(row.original.id)}>
                <Trash2 className="mr-2 h-4 w-4 text-red-600" />
                删除
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    []
  )

  return (
    <div className="space-y-6">
      <PageHeader title="费用标准设置" description="管理各类费用报销的标准和限额">
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          新增标准
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={standards}
        searchKey="description"
        searchPlaceholder="搜索费用标准..."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? '编辑费用标准' : '新增费用标准'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>费用类型</Label>
              <Select
                value={formData.type}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, type: value as ExpenseType }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(ExpenseTypeLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>级别</Label>
              <Input
                value={formData.level}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, level: e.target.value }))
                }
                placeholder="如：普通员工、部门经理、高管"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>最高限额</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.maxAmount || ''}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      maxAmount: Number(e.target.value),
                    }))
                  }
                  placeholder="0.00"
                />
              </div>
              <div className="grid gap-2">
                <Label>单位</Label>
                <Select
                  value={formData.unit}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, unit: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="元/天">元/天</SelectItem>
                    <SelectItem value="元/次">元/次</SelectItem>
                    <SelectItem value="元/月">元/月</SelectItem>
                    <SelectItem value="元/人">元/人</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label>说明</Label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="费用标准说明"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSave}>保存</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
