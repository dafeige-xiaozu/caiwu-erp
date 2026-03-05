'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatCard } from '@/components/shared/stat-card'
import { AmountDisplay } from '@/components/shared/amount-display'
import { DollarSign, FileText, Receipt, AlertTriangle, ArrowRight } from 'lucide-react'
import { useNotificationStore } from '@/stores/notification-store'
import { useAuthStore } from '@/stores/auth-store'
import Link from 'next/link'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const monthlyData = [
  { month: '2025-08', income: 180000, expense: 145000 },
  { month: '2025-09', income: 220000, expense: 168000 },
  { month: '2025-10', income: 195000, expense: 152000 },
  { month: '2025-11', income: 240000, expense: 175000 },
  { month: '2025-12', income: 280000, expense: 198000 },
  { month: '2026-01', income: 250000, expense: 185000 },
]

const recentVouchers = [
  { id: 'v008', number: '收-2026-001', date: '2026-01-25', summary: '收到B客户预付款', amount: 50000, status: 'pending' },
  { id: 'v007', number: '记-2026-007', date: '2026-01-22', summary: '支付供应商货款', amount: 56500, status: 'draft' },
  { id: 'v006', number: '记-2026-006', date: '2026-01-20', summary: '结转销售成本', amount: 120000, status: 'draft' },
  { id: 'v005', number: '记-2026-005', date: '2026-01-18', summary: '计提工资', amount: 140000, status: 'pending' },
  { id: 'v004', number: '记-2026-004', date: '2026-01-15', summary: '支付房租', amount: 15000, status: 'approved' },
]

const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  draft: { label: '草稿', variant: 'secondary' },
  pending: { label: '待审核', variant: 'outline' },
  approved: { label: '已审核', variant: 'default' },
}

export default function DashboardPage() {
  const { currentUser } = useAuthStore()
  const { todos } = useNotificationStore()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          欢迎回来，{currentUser?.name}
        </h1>
        <p className="text-muted-foreground">2026年1月 第1期 | 当前角色：{currentUser?.department}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="本月收入"
          value="¥250,000"
          icon={DollarSign}
          trend="up"
          trendValue="8.2%"
          description="较上月"
        />
        <StatCard
          title="待审凭证"
          value="2"
          icon={FileText}
          description="需要尽快审核"
        />
        <StatCard
          title="待开发票"
          value="3"
          icon={Receipt}
          description="待处理"
        />
        <StatCard
          title="预警事项"
          value="2"
          icon={AlertTriangle}
          description="效期/逾期预警"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-base">月度收支趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" tick={{ fontSize: 12 }} />
                <YAxis className="text-xs" tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 10000}万`} />
                <Tooltip
                  formatter={(value) => [`¥${(Number(value) / 10000).toFixed(1)}万`, '']}
                  labelFormatter={(label) => `${label}`}
                />
                <Legend />
                <Bar dataKey="income" name="收入" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="支出" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">我的待办</CardTitle>
            <Badge variant="secondary">{todos.length}</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todos.map(todo => (
                <Link
                  key={todo.id}
                  href={todo.link}
                  className="flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{todo.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{todo.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">最近凭证</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/ledger/vouchers">查看全部 <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {recentVouchers.map(v => (
              <Link
                key={v.id}
                href={`/ledger/vouchers/${v.id}`}
                className="flex items-center gap-4 rounded-lg border p-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{v.number}</span>
                    <Badge variant={statusMap[v.status]?.variant || 'secondary'}>
                      {statusMap[v.status]?.label || v.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{v.date} | {v.summary}</p>
                </div>
                <AmountDisplay value={v.amount} className="text-sm font-medium" />
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
