export interface Customer {
  id: string
  code: string
  name: string
  contactPerson: string
  phone: string
  email: string
  address: string
  creditLimit: number
  paymentTermDays: number
  taxNumber: string
  bankName: string
  bankAccount: string
  enabled: boolean
  createdAt: string
  remark?: string
}

export interface Supplier {
  id: string
  code: string
  name: string
  contactPerson: string
  phone: string
  email: string
  address: string
  paymentTermDays: number
  taxNumber: string
  bankName: string
  bankAccount: string
  enabled: boolean
  createdAt: string
  remark?: string
}

export enum BillStatus {
  PENDING = 'pending',
  PARTIAL = 'partial',
  SETTLED = 'settled',
  OVERDUE = 'overdue',
}

export const BillStatusLabels: Record<BillStatus, string> = {
  [BillStatus.PENDING]: '未结算',
  [BillStatus.PARTIAL]: '部分结算',
  [BillStatus.SETTLED]: '已结清',
  [BillStatus.OVERDUE]: '已逾期',
}

export interface ReceivableBill {
  id: string
  billNumber: string
  customerId: string
  customerName: string
  amount: number
  receivedAmount: number
  remainingAmount: number
  billDate: string
  dueDate: string
  status: BillStatus
  relatedOrderId?: string
  remark?: string
  createdAt: string
}

export interface PayableBill {
  id: string
  billNumber: string
  supplierId: string
  supplierName: string
  amount: number
  paidAmount: number
  remainingAmount: number
  billDate: string
  dueDate: string
  status: BillStatus
  relatedOrderId?: string
  remark?: string
  createdAt: string
}

export interface ReceiptRecord {
  id: string
  receiptNumber: string
  customerId: string
  customerName: string
  amount: number
  paymentMethod: string
  receiptDate: string
  relatedBillIds: string[]
  remark?: string
  createdBy: string
  createdAt: string
}

export enum PaymentRequestStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  PAID = 'paid',
  REJECTED = 'rejected',
}

export const PaymentRequestStatusLabels: Record<PaymentRequestStatus, string> = {
  [PaymentRequestStatus.DRAFT]: '草稿',
  [PaymentRequestStatus.PENDING]: '待审批',
  [PaymentRequestStatus.APPROVED]: '已审批',
  [PaymentRequestStatus.PAID]: '已付款',
  [PaymentRequestStatus.REJECTED]: '已驳回',
}

export interface PaymentRequest {
  id: string
  requestNumber: string
  supplierId: string
  supplierName: string
  amount: number
  reason: string
  status: PaymentRequestStatus
  relatedBillIds: string[]
  requestDate: string
  createdBy: string
  approvedBy?: string
  approvedAt?: string
  remark?: string
  createdAt: string
}

export interface PaymentRecord {
  id: string
  paymentNumber: string
  supplierId: string
  supplierName: string
  amount: number
  paymentMethod: string
  paymentDate: string
  relatedBillIds: string[]
  relatedRequestId?: string
  remark?: string
  createdBy: string
  createdAt: string
}

export interface AgingBracket {
  label: string
  min: number
  max: number | null
}

export interface AgingRecord {
  id: string
  name: string
  total: number
  current: number
  days30: number
  days60: number
  days90: number
  days180: number
  over180: number
}
