'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/stores/auth-store'
import { Role, RoleLabels } from '@/types'
import { initMockData } from '@/mock'

const mockUsers = [
  { id: '1', username: 'zhangkuaiji', name: '张会计', role: Role.ACCOUNTANT, department: '财务部', email: 'zhang@company.com', phone: '13800138001' },
  { id: '2', username: 'lichuna', name: '李出纳', role: Role.CASHIER, department: '财务部', email: 'li@company.com', phone: '13800138002' },
  { id: '3', username: 'wangjingli', name: '王经理', role: Role.FINANCE_MANAGER, department: '财务部', email: 'wang@company.com', phone: '13800138003' },
  { id: '4', username: 'zhaoyuangong', name: '赵员工', role: Role.EMPLOYEE, department: '销售部', email: 'zhao@company.com', phone: '13800138004' },
  { id: '5', username: 'sunzongjian', name: '孙总监', role: Role.ADMIN, department: '管理层', email: 'sun@company.com', phone: '13800138005' },
]

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuthStore()
  const [selectedUserId, setSelectedUserId] = useState<string>('')

  const handleLogin = () => {
    const user = mockUsers.find(u => u.id === selectedUserId)
    if (!user) return
    initMockData()
    login(user)
    router.push('/dashboard')
  }

  return (
    <Card className="w-[420px]">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">财务管理系统</CardTitle>
        <CardDescription>请选择角色登录系统</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>选择用户角色</Label>
          <Select value={selectedUserId} onValueChange={setSelectedUserId}>
            <SelectTrigger>
              <SelectValue placeholder="请选择登录角色" />
            </SelectTrigger>
            <SelectContent>
              {mockUsers.map(user => (
                <SelectItem key={user.id} value={user.id}>
                  {user.name} - {RoleLabels[user.role]}（{user.department}）
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button className="w-full" size="lg" onClick={handleLogin} disabled={!selectedUserId}>
          登 录
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          演示系统，选择角色即可登录，不同角色拥有不同权限
        </p>
      </CardContent>
    </Card>
  )
}
