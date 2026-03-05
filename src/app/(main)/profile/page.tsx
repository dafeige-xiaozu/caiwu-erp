'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/stores/auth-store'
import { RoleLabels } from '@/types'

export default function ProfilePage() {
  const { currentUser } = useAuthStore()

  if (!currentUser) return null

  const fields = [
    { label: '姓名', value: currentUser.name },
    { label: '用户名', value: currentUser.username },
    { label: '角色', value: RoleLabels[currentUser.role] },
    { label: '部门', value: currentUser.department },
    { label: '邮箱', value: currentUser.email },
    { label: '电话', value: currentUser.phone },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">个人中心</h1>
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>基本信息</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {fields.map(field => (
            <div key={field.label} className="grid grid-cols-3 gap-4">
              <Label className="text-right text-muted-foreground">{field.label}</Label>
              <div className="col-span-2">{field.value}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
