'use client'

import { useAuthStore } from '@/stores/auth-store'
import { Role } from '@/types'

export function usePermission() {
  const { currentUser, hasRole } = useAuthStore()

  const canAccess = (requiredRoles: Role[]): boolean => {
    return hasRole(requiredRoles)
  }

  const isAccountant = currentUser?.role === Role.ACCOUNTANT
  const isCashier = currentUser?.role === Role.CASHIER
  const isFinanceManager = currentUser?.role === Role.FINANCE_MANAGER
  const isEmployee = currentUser?.role === Role.EMPLOYEE
  const isAdmin = currentUser?.role === Role.ADMIN

  return {
    currentUser,
    canAccess,
    isAccountant,
    isCashier,
    isFinanceManager,
    isEmployee,
    isAdmin,
  }
}
