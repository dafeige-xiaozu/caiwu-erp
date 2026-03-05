'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { DollarSign, Clock, CheckCircle2 } from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const departmentData = [
  { name: '销售部', value: 45800 },
  { name: '财务部', value: 18500 },
  { name: '技术部', value: 32000 },
  { name: '行政部', value: 15200 },
  { name: '人事部', value: 8600 },
]

const COLORS = [
  'hsl(221, 83%, 53%)',
  'hsl(142, 76%, 36%)',
  'hsl(38, 92%, 50%)',
  'hsl(0, 84%, 60%)',
  'hsl(262, 83%, 58%)',
]

const monthlyTrendData = [
  { month: '2025-08', amount: 38000 },
  { month: '2025-09', amount: 45000 },
  { month: '2025-10', amount: 32000 },
  { month: '2025-11', amount: 51000 },
  { month: '2025-12', amount: 48000 },
  { month: '2026-01', amount: 56300 },
]

export default function ExpenseStatisticsPage() {
  const totalAmount = departmentData.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="报销统计" description="费用报销数据分析与统计" />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="本月报销总额"
          value={`¥${(56300).toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`}
          icon={DollarSign}
          trend="up"
          trendValue="17.3%"
          description="较上月"
        />
        <StatCard
          title="待审批数量"
          value="3"
          icon={Clock}
          description="需要尽快处理"
        />
        <StatCard
          title="已付款数量"
          value="8"
          icon={CheckCircle2}
          description="本月已完成付款"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">部门费用分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={110}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${((percent ?? 0) * 100).toFixed(1)}%`
                  }
                >
                  {departmentData.map((_entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [
                    `¥${Number(value).toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
                    '金额',
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              {departmentData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2 text-sm">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-muted-foreground">{entry.name}</span>
                  <span className="font-medium">
                    ¥{entry.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">月度报销趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12 }}
                  className="text-xs"
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  className="text-xs"
                  tickFormatter={(v) => `${(v / 10000).toFixed(0)}万`}
                />
                <Tooltip
                  formatter={(value) => [
                    `¥${Number(value).toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
                    '报销金额',
                  ]}
                  labelFormatter={(label) => `${label}`}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="amount"
                  name="报销金额"
                  stroke="hsl(221, 83%, 53%)"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">费用汇总</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {departmentData.map((dept, index) => (
              <div
                key={dept.name}
                className="rounded-lg border p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm font-medium">{dept.name}</span>
                </div>
                <p className="text-xl font-bold tabular-nums">
                  ¥{dept.value.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  占比 {((dept.value / totalAmount) * 100).toFixed(1)}%
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
