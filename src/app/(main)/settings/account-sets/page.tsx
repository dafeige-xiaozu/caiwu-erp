'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { Database, Calendar, CheckCircle, HardDrive } from 'lucide-react'

export default function AccountSetsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="账套管理" description="查看和管理当前账套信息" />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Database className="h-5 w-5 text-primary" />
            当前账套信息
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border p-4">
              <dt className="text-sm text-muted-foreground">账套名称</dt>
              <dd className="mt-1 text-lg font-semibold">食品加工企业</dd>
            </div>
            <div className="rounded-lg border p-4">
              <dt className="text-sm text-muted-foreground">创建日期</dt>
              <dd className="mt-1 flex items-center gap-2 text-lg font-semibold">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                2025-01-01
              </dd>
            </div>
            <div className="rounded-lg border p-4">
              <dt className="text-sm text-muted-foreground">当前期间</dt>
              <dd className="mt-1 text-lg font-semibold">2026年1月</dd>
            </div>
            <div className="rounded-lg border p-4">
              <dt className="text-sm text-muted-foreground">启用状态</dt>
              <dd className="mt-1">
                <Badge variant="default" className="flex w-fit items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  已启用
                </Badge>
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">账套操作</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Button variant="outline">
              <HardDrive className="mr-2 h-4 w-4" />
              备份账套
            </Button>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            定期备份账套数据，确保数据安全。
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
