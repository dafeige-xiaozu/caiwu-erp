'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { ChevronRight, Pencil } from 'lucide-react'

interface ApprovalStep {
  role: string
}

interface ApprovalFlow {
  id: string
  name: string
  description: string
  steps: ApprovalStep[]
}

const approvalFlows: ApprovalFlow[] = [
  {
    id: '1',
    name: '凭证审核',
    description: '记账凭证的审核流程',
    steps: [{ role: '会计' }, { role: '财务经理' }],
  },
  {
    id: '2',
    name: '费用报销 - 差旅/办公/交通/通讯',
    description: '一般费用报销审批流程',
    steps: [{ role: '部门主管' }, { role: '财务' }],
  },
  {
    id: '3',
    name: '费用报销 - 招待费',
    description: '招待费需总经理审批',
    steps: [{ role: '部门主管' }, { role: '总经理' }, { role: '财务' }],
  },
  {
    id: '4',
    name: '付款审批',
    description: '付款申请的审批流程',
    steps: [{ role: '会计' }, { role: '财务经理' }],
  },
]

export default function ApprovalFlowsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="审批流配置" description="配置各业务的审批流程" />

      <div className="grid gap-4 md:grid-cols-2">
        {approvalFlows.map((flow) => (
          <Card key={flow.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle className="text-base">{flow.name}</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">{flow.description}</p>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Pencil className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                {flow.steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="rounded-lg border bg-muted/50 px-3 py-2 text-sm font-medium">
                      {step.role}
                    </div>
                    {index < flow.steps.length - 1 && (
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
