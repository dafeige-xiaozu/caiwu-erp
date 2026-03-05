'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { FileText } from 'lucide-react'

interface TaxReportItem {
  id: string
  name: string
  cycle: string
  lastDeclareDate: string | null
  status: 'declared' | 'pending' | 'not_started'
}

const taxReports: TaxReportItem[] = [
  {
    id: '1',
    name: '增值税',
    cycle: '月度',
    lastDeclareDate: '2025-12-15',
    status: 'pending',
  },
  {
    id: '2',
    name: '企业所得税',
    cycle: '季度',
    lastDeclareDate: '2025-10-25',
    status: 'declared',
  },
  {
    id: '3',
    name: '个人所得税',
    cycle: '月度',
    lastDeclareDate: '2025-12-15',
    status: 'pending',
  },
  {
    id: '4',
    name: '印花税',
    cycle: '季度',
    lastDeclareDate: '2025-10-20',
    status: 'not_started',
  },
  {
    id: '5',
    name: '附加税',
    cycle: '月度',
    lastDeclareDate: '2025-12-15',
    status: 'pending',
  },
]

const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  declared: { label: '已申报', variant: 'default' },
  pending: { label: '待申报', variant: 'secondary' },
  not_started: { label: '未开始', variant: 'outline' },
}

export default function TaxReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="税务报表" description="各税种申报表概览" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {taxReports.map((report) => {
          const statusInfo = statusMap[report.status]
          return (
            <Card key={report.id}>
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{report.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">申报周期：{report.cycle}</p>
                  </div>
                </div>
                <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
              </CardHeader>
              <CardContent>
                <dl className="text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">最近申报日期</dt>
                    <dd className="font-medium">
                      {report.lastDeclareDate ?? '--'}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
