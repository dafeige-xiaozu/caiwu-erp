'use client'

import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/page-header'
import { DataTable } from '@/components/shared/data-table'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useMockQuery } from '@/hooks/use-mock-query'
import { useMockMutation } from '@/hooks/use-mock-mutation'
import { db } from '@/mock'
import { generateId } from '@/lib/utils'
import {
  Account,
  AccountCategory,
  AccountCategoryLabels,
} from '@/types'

const categoryVariantMap: Record<string, 'default' | 'secondary' | 'outline' | 'destructive'> = {
  [AccountCategory.ASSET]: 'default',
  [AccountCategory.LIABILITY]: 'secondary',
  [AccountCategory.EQUITY]: 'outline',
  [AccountCategory.COST]: 'secondary',
  [AccountCategory.REVENUE]: 'default',
  [AccountCategory.EXPENSE]: 'destructive',
}

const columns: ColumnDef<Account>[] = [
  {
    accessorKey: 'code',
    header: '科目编码',
    cell: ({ row }) => {
      const level = row.original.level
      return (
        <span style={{ paddingLeft: `${(level - 1) * 24}px` }} className="font-mono text-sm">
          {row.original.code}
        </span>
      )
    },
  },
  {
    accessorKey: 'name',
    header: '科目名称',
    cell: ({ row }) => (
      <span className="font-medium">{row.original.name}</span>
    ),
  },
  {
    accessorKey: 'category',
    header: '科目类别',
    cell: ({ row }) => (
      <Badge variant={categoryVariantMap[row.original.category] || 'outline'}>
        {AccountCategoryLabels[row.original.category]}
      </Badge>
    ),
  },
  {
    accessorKey: 'balanceDirection',
    header: '余额方向',
    cell: ({ row }) => (
      <span>{row.original.balanceDirection === 'debit' ? '借' : '贷'}</span>
    ),
  },
  {
    accessorKey: 'enabled',
    header: '状态',
    cell: ({ row }) => (
      <Badge variant={row.original.enabled ? 'default' : 'secondary'}>
        {row.original.enabled ? '已启用' : '已停用'}
      </Badge>
    ),
  },
]

interface NewAccountForm {
  parentId: string
  code: string
  name: string
  category: AccountCategory
  balanceDirection: 'debit' | 'credit'
}

const initialForm: NewAccountForm = {
  parentId: '',
  code: '',
  name: '',
  category: AccountCategory.ASSET,
  balanceDirection: 'debit',
}

export default function AccountsPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState<NewAccountForm>(initialForm)

  const { data: accountsResult, isLoading, refetch } = useMockQuery(
    () => db.getAll<Account>('accounts', undefined, { page: 1, pageSize: 9999 }, 'code', 'asc'),
    []
  )

  const accounts = accountsResult?.data || []

  const parentAccounts = accounts.filter(a => !a.isLeaf || a.level === 1)

  const createMutation = useMockMutation(
    (newAccount: Account) => db.create('accounts', newAccount),
    {
      onSuccess: () => {
        toast.success('科目创建成功')
        setDialogOpen(false)
        setForm(initialForm)
        refetch()
      },
      onError: () => {
        toast.error('创建失败')
      },
    }
  )

  const handleSubmit = () => {
    if (!form.code || !form.name) {
      toast.error('请填写科目编码和名称')
      return
    }

    const parentAccount = form.parentId ? accounts.find(a => a.id === form.parentId) : null
    const level = parentAccount ? parentAccount.level + 1 : 1

    const newAccount: Account = {
      id: generateId(),
      code: form.code,
      name: form.name,
      category: form.category,
      parentId: form.parentId || null,
      level,
      isLeaf: true,
      auxiliaryAccounting: [],
      enabled: true,
      balanceDirection: form.balanceDirection,
    }

    createMutation.mutate(newAccount)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="科目设置" description="管理会计科目体系" />
        <TableSkeleton rows={10} columns={5} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="科目设置" description="管理会计科目体系" />

      <DataTable
        columns={columns}
        data={accounts}
        searchKey="code"
        searchPlaceholder="搜索科目编码或名称..."
        pageSize={9999}
        toolbar={
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            新增科目
          </Button>
        }
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>新增会计科目</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="parentId">上级科目</Label>
              <Select
                value={form.parentId}
                onValueChange={(value) => setForm(prev => ({ ...prev, parentId: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="无（一级科目）" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">无（一级科目）</SelectItem>
                  {parentAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      {account.code} {account.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">科目编码</Label>
              <Input
                id="code"
                value={form.code}
                onChange={(e) => setForm(prev => ({ ...prev, code: e.target.value }))}
                placeholder="例如：100201"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="name">科目名称</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder="例如：银行存款-招商银行"
              />
            </div>
            <div className="grid gap-2">
              <Label>科目类别</Label>
              <Select
                value={form.category}
                onValueChange={(value) => setForm(prev => ({ ...prev, category: value as AccountCategory }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(AccountCategoryLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>余额方向</Label>
              <Select
                value={form.balanceDirection}
                onValueChange={(value) => setForm(prev => ({ ...prev, balanceDirection: value as 'debit' | 'credit' }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="debit">借方</SelectItem>
                  <SelectItem value="credit">贷方</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSubmit} disabled={createMutation.isLoading}>
              {createMutation.isLoading ? '保存中...' : '保存'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
