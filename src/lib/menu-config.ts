import {
  LayoutDashboard,
  BookOpen,
  ArrowLeftRight,
  Receipt,
  Package,
  FileSpreadsheet,
  Settings,
  type LucideIcon,
} from 'lucide-react'
import { Role } from '@/types'

export interface MenuItem {
  key: string
  label: string
  icon?: LucideIcon
  path?: string
  roles: Role[]
  children?: MenuItem[]
}

export const menuConfig: MenuItem[] = [
  {
    key: 'dashboard',
    label: '工作台',
    icon: LayoutDashboard,
    path: '/dashboard',
    roles: [Role.ACCOUNTANT, Role.CASHIER, Role.FINANCE_MANAGER, Role.EMPLOYEE, Role.ADMIN],
  },
  {
    key: 'ledger',
    label: '总账管理',
    icon: BookOpen,
    roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN],
    children: [
      { key: 'accounts', label: '科目设置', path: '/ledger/accounts', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'vouchers', label: '凭证管理', path: '/ledger/vouchers', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'general-ledger', label: '总账查询', path: '/ledger/general-ledger', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
      { key: 'detail-ledger', label: '明细账查询', path: '/ledger/detail-ledger', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
      { key: 'period-closing', label: '期末结转', path: '/ledger/period-closing', roles: [Role.ACCOUNTANT] },
      { key: 'reports', label: '财务报表', path: '/ledger/reports', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
    ],
  },
  {
    key: 'receivable-payable',
    label: '应收应付',
    icon: ArrowLeftRight,
    roles: [Role.ACCOUNTANT, Role.CASHIER, Role.FINANCE_MANAGER, Role.ADMIN],
    children: [
      { key: 'customers', label: '客户档案', path: '/receivable-payable/customers', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'suppliers', label: '供应商档案', path: '/receivable-payable/suppliers', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'receivables', label: '应收单', path: '/receivable-payable/receivables', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
      { key: 'receipts', label: '收款单', path: '/receivable-payable/receipts', roles: [Role.ACCOUNTANT, Role.CASHIER, Role.FINANCE_MANAGER] },
      { key: 'payables', label: '应付单', path: '/receivable-payable/payables', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
      { key: 'payment-requests', label: '付款申请', path: '/receivable-payable/payment-requests', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'payments', label: '付款单', path: '/receivable-payable/payments', roles: [Role.ACCOUNTANT, Role.CASHIER, Role.FINANCE_MANAGER] },
      { key: 'aging-analysis', label: '账龄分析', path: '/receivable-payable/aging-analysis', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
    ],
  },
  {
    key: 'expense',
    label: '费用报销',
    icon: Receipt,
    roles: [Role.ACCOUNTANT, Role.CASHIER, Role.FINANCE_MANAGER, Role.EMPLOYEE, Role.ADMIN],
    children: [
      { key: 'apply', label: '报销申请', path: '/expense/apply', roles: [Role.ACCOUNTANT, Role.CASHIER, Role.FINANCE_MANAGER, Role.EMPLOYEE, Role.ADMIN] },
      { key: 'my-expenses', label: '我的报销', path: '/expense/my-expenses', roles: [Role.ACCOUNTANT, Role.CASHIER, Role.FINANCE_MANAGER, Role.EMPLOYEE, Role.ADMIN] },
      { key: 'approval', label: '报销审批', path: '/expense/approval', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
      { key: 'standards', label: '费用标准', path: '/expense/standards', roles: [Role.FINANCE_MANAGER] },
      { key: 'statistics', label: '报销统计', path: '/expense/statistics', roles: [Role.FINANCE_MANAGER, Role.ADMIN] },
    ],
  },
  {
    key: 'inventory',
    label: '进销存',
    icon: Package,
    roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN],
    children: [
      { key: 'materials', label: '物料档案', path: '/inventory/materials', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'warehouses', label: '仓库设置', path: '/inventory/warehouses', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'purchase-orders', label: '采购订单', path: '/inventory/purchase-orders', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'purchase-inbound', label: '采购入库', path: '/inventory/purchase-inbound', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'sales-orders', label: '销售订单', path: '/inventory/sales-orders', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'sales-outbound', label: '销售出库', path: '/inventory/sales-outbound', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'stock-query', label: '库存查询', path: '/inventory/stock-query', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
      { key: 'expiry-warning', label: '效期预警', path: '/inventory/expiry-warning', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'stocktaking', label: '库存盘点', path: '/inventory/stocktaking', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'inventory-reports', label: '进销存报表', path: '/inventory/reports', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN] },
    ],
  },
  {
    key: 'tax',
    label: '发票税务',
    icon: FileSpreadsheet,
    roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER, Role.ADMIN],
    children: [
      { key: 'output-invoices', label: '销项发票', path: '/tax/output-invoices', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'input-invoices', label: '进项发票', path: '/tax/input-invoices', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'invoice-ledger', label: '发票台账', path: '/tax/invoice-ledger', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'vat-declaration', label: '增值税申报', path: '/tax/vat-declaration', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
      { key: 'tax-reports', label: '税务报表', path: '/tax/tax-reports', roles: [Role.ACCOUNTANT, Role.FINANCE_MANAGER] },
    ],
  },
  {
    key: 'settings',
    label: '系统设置',
    icon: Settings,
    roles: [Role.FINANCE_MANAGER, Role.ADMIN],
    children: [
      { key: 'account-sets', label: '账套管理', path: '/settings/account-sets', roles: [Role.FINANCE_MANAGER] },
      { key: 'periods', label: '会计期间', path: '/settings/periods', roles: [Role.FINANCE_MANAGER] },
      { key: 'approval-flows', label: '审批流配置', path: '/settings/approval-flows', roles: [Role.FINANCE_MANAGER] },
      { key: 'permissions', label: '用户权限', path: '/settings/permissions', roles: [Role.FINANCE_MANAGER, Role.ADMIN] },
      { key: 'integrations', label: '接口管理', path: '/settings/integrations', roles: [Role.FINANCE_MANAGER] },
    ],
  },
]
