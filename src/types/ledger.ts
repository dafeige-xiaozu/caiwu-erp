export enum AccountCategory {
  ASSET = 'asset',
  LIABILITY = 'liability',
  EQUITY = 'equity',
  COST = 'cost',
  REVENUE = 'revenue',
  EXPENSE = 'expense',
}

export const AccountCategoryLabels: Record<AccountCategory, string> = {
  [AccountCategory.ASSET]: '资产类',
  [AccountCategory.LIABILITY]: '负债类',
  [AccountCategory.EQUITY]: '所有者权益类',
  [AccountCategory.COST]: '成本类',
  [AccountCategory.REVENUE]: '损益类-收入',
  [AccountCategory.EXPENSE]: '损益类-费用',
}

export interface Account {
  id: string
  code: string
  name: string
  category: AccountCategory
  parentId: string | null
  level: number
  isLeaf: boolean
  auxiliaryAccounting: string[]
  enabled: boolean
  balanceDirection: 'debit' | 'credit'
  description?: string
}

export enum VoucherStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  POSTED = 'posted',
  REJECTED = 'rejected',
}

export const VoucherStatusLabels: Record<VoucherStatus, string> = {
  [VoucherStatus.DRAFT]: '草稿',
  [VoucherStatus.PENDING]: '待审核',
  [VoucherStatus.APPROVED]: '已审核',
  [VoucherStatus.POSTED]: '已过账',
  [VoucherStatus.REJECTED]: '已驳回',
}

export enum VoucherType {
  RECEIPT = 'receipt',
  PAYMENT = 'payment',
  TRANSFER = 'transfer',
  GENERAL = 'general',
}

export const VoucherTypeLabels: Record<VoucherType, string> = {
  [VoucherType.RECEIPT]: '收',
  [VoucherType.PAYMENT]: '付',
  [VoucherType.TRANSFER]: '转',
  [VoucherType.GENERAL]: '记',
}

export interface VoucherEntry {
  id: string
  summary: string
  accountId: string
  accountCode: string
  accountName: string
  debitAmount: number
  creditAmount: number
}

export interface Voucher {
  id: string
  voucherNumber: string
  type: VoucherType
  date: string
  entries: VoucherEntry[]
  totalDebit: number
  totalCredit: number
  status: VoucherStatus
  attachmentCount: number
  createdBy: string
  createdAt: string
  approvedBy?: string
  approvedAt?: string
  postedBy?: string
  postedAt?: string
  remark?: string
}

export interface AccountBalance {
  accountId: string
  accountCode: string
  accountName: string
  periodBeginDebit: number
  periodBeginCredit: number
  periodDebit: number
  periodCredit: number
  periodEndDebit: number
  periodEndCredit: number
}

export interface LedgerEntry {
  date: string
  voucherNumber: string
  summary: string
  debitAmount: number
  creditAmount: number
  balance: number
  direction: 'debit' | 'credit' | 'flat'
}

export interface AccountingPeriod {
  id: string
  year: number
  month: number
  name: string
  isClosed: boolean
  closedAt?: string
}
