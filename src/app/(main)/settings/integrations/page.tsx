'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/page-header'
import { Settings, Wifi, WifiOff, TestTube } from 'lucide-react'

interface IntegrationItem {
  id: string
  name: string
  description: string
  configured: boolean
}

const integrations: IntegrationItem[] = [
  {
    id: '1',
    name: '税控系统接口',
    description: '连接税控开票系统，实现发票自动开具与数据同步。',
    configured: true,
  },
  {
    id: '2',
    name: 'HR系统接口',
    description: '对接人力资源系统，同步员工信息和薪酬数据。',
    configured: false,
  },
  {
    id: '3',
    name: '银行接口',
    description: '连接银行系统，实现银行对账和电子回单自动获取。',
    configured: false,
  },
  {
    id: '4',
    name: '供应链系统接口',
    description: '对接供应链管理系统，同步采购订单和库存数据。',
    configured: false,
  },
]

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="接口管理" description="配置和管理外部系统接口" />

      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((item) => (
          <Card key={item.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Settings className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">{item.name}</CardTitle>
                  <div className="mt-1">
                    {item.configured ? (
                      <Badge variant="default" className="flex w-fit items-center gap-1">
                        <Wifi className="h-3 w-3" />
                        已配置
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="flex w-fit items-center gap-1">
                        <WifiOff className="h-3 w-3" />
                        未配置
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">{item.description}</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Settings className="mr-2 h-4 w-4" />
                  配置
                </Button>
                {item.configured && (
                  <Button variant="outline" size="sm">
                    <TestTube className="mr-2 h-4 w-4" />
                    测试连接
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
