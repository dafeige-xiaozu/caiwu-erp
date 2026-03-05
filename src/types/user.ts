export enum Role {
  ACCOUNTANT = 'accountant',
  CASHIER = 'cashier',
  FINANCE_MANAGER = 'finance_manager',
  EMPLOYEE = 'employee',
  ADMIN = 'admin',
}

export interface User {
  id: string
  username: string
  name: string
  role: Role
  department: string
  email: string
  phone: string
  avatar?: string
}

export const RoleLabels: Record<Role, string> = {
  [Role.ACCOUNTANT]: '会计',
  [Role.CASHIER]: '出纳',
  [Role.FINANCE_MANAGER]: '财务经理',
  [Role.EMPLOYEE]: '员工',
  [Role.ADMIN]: '管理层',
}
