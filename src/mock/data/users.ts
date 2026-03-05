import { User, Role } from '@/types'

export const usersData: User[] = [
  {
    id: '1',
    username: 'zhangkuaiji',
    name: '张会计',
    role: Role.ACCOUNTANT,
    department: '财务部',
    email: 'zhang@company.com',
    phone: '13800138001',
  },
  {
    id: '2',
    username: 'lichuna',
    name: '李出纳',
    role: Role.CASHIER,
    department: '财务部',
    email: 'li@company.com',
    phone: '13800138002',
  },
  {
    id: '3',
    username: 'wangjingli',
    name: '王经理',
    role: Role.FINANCE_MANAGER,
    department: '财务部',
    email: 'wang@company.com',
    phone: '13800138003',
  },
  {
    id: '4',
    username: 'zhaoyuangong',
    name: '赵员工',
    role: Role.EMPLOYEE,
    department: '销售部',
    email: 'zhao@company.com',
    phone: '13800138004',
  },
  {
    id: '5',
    username: 'sunzongjian',
    name: '孙总监',
    role: Role.ADMIN,
    department: '管理层',
    email: 'sun@company.com',
    phone: '13800138005',
  },
]
