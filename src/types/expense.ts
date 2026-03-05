export enum ExpenseType {
  TRAVEL = 'travel',
  OFFICE = 'office',
  ENTERTAINMENT = 'entertainment',
  TRANSPORT = 'transport',
  COMMUNICATION = 'communication',
  TRAINING = 'training',
}

export const ExpenseTypeLabels: Record<ExpenseType, string> = {
  [ExpenseType.TRAVEL]: '差旅费',
  [ExpenseType.OFFICE]: '办公费',
  [ExpenseType.ENTERTAINMENT]: '招待费',
  [ExpenseType.TRANSPORT]: '交通费',
  [ExpenseType.COMMUNICATION]: '通讯费',
  [ExpenseType.TRAINING]: '培训费',
}

export enum ExpenseStatus {
  DRAFT = 'draft',
  PENDING_DEPT = 'pending_dept',
  PENDING_FINANCE = 'pending_finance',
  PENDING_GM = 'pending_gm',
  APPROVED = 'approved',
  PAID = 'paid',
  REJECTED = 'rejected',
}

export const ExpenseStatusLabels: Record<ExpenseStatus, string> = {
  [ExpenseStatus.DRAFT]: '草稿',
  [ExpenseStatus.PENDING_DEPT]: '待部门审批',
  [ExpenseStatus.PENDING_FINANCE]: '待财务审批',
  [ExpenseStatus.PENDING_GM]: '待总经理审批',
  [ExpenseStatus.APPROVED]: '已审批',
  [ExpenseStatus.PAID]: '已付款',
  [ExpenseStatus.REJECTED]: '已驳回',
}

export interface ExpenseItem {
  id: string
  date: string
  type: ExpenseType
  description: string
  amount: number
  invoiceNumber?: string
  invoiceUrl?: string
}

export interface ExpenseReport {
  id: string
  reportNumber: string
  title: string
  applicantId: string
  applicantName: string
  department: string
  type: ExpenseType
  items: ExpenseItem[]
  totalAmount: number
  status: ExpenseStatus
  submitDate: string
  approvalHistory: ApprovalRecord[]
  remark?: string
  createdAt: string
}

export interface ApprovalRecord {
  id: string
  approverName: string
  action: 'approve' | 'reject'
  comment: string
  timestamp: string
}

export interface ExpenseStandard {
  id: string
  type: ExpenseType
  level: string
  maxAmount: number
  unit: string
  description: string
}
