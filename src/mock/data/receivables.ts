import { ReceivableBill, PayableBill, ReceiptRecord, PaymentRequest, PaymentRecord, BillStatus, PaymentRequestStatus } from '@/types'

export const receivableBillsData: ReceivableBill[] = [
  { id: 'rb001', billNumber: 'AR-2026-001', customerId: 'c001', customerName: '上海美食食品有限公司', amount: 226000, receivedAmount: 113000, remainingAmount: 113000, billDate: '2026-01-10', dueDate: '2026-02-09', status: BillStatus.PARTIAL, relatedOrderId: 'so001', createdAt: '2026-01-10' },
  { id: 'rb002', billNumber: 'AR-2026-002', customerId: 'c002', customerName: '北京好味来餐饮管理有限公司', amount: 56500, receivedAmount: 0, remainingAmount: 56500, billDate: '2026-01-15', dueDate: '2026-03-01', status: BillStatus.PENDING, createdAt: '2026-01-15' },
  { id: 'rb003', billNumber: 'AR-2026-003', customerId: 'c003', customerName: '广州鲜之道贸易有限公司', amount: 33900, receivedAmount: 33900, remainingAmount: 0, billDate: '2025-12-20', dueDate: '2026-01-19', status: BillStatus.SETTLED, createdAt: '2025-12-20' },
  { id: 'rb004', billNumber: 'AR-2025-010', customerId: 'c005', customerName: '杭州食尚食品配送有限公司', amount: 45000, receivedAmount: 0, remainingAmount: 45000, billDate: '2025-10-15', dueDate: '2025-11-14', status: BillStatus.OVERDUE, createdAt: '2025-10-15' },
]

export const payableBillsData: PayableBill[] = [
  { id: 'pb001', billNumber: 'AP-2026-001', supplierId: 's001', supplierName: '山东粮油供应有限公司', amount: 56500, paidAmount: 56500, remainingAmount: 0, billDate: '2026-01-08', dueDate: '2026-02-07', status: BillStatus.SETTLED, relatedOrderId: 'po001', createdAt: '2026-01-08' },
  { id: 'pb002', billNumber: 'AP-2026-002', supplierId: 's003', supplierName: '内蒙古牧业有限公司', amount: 27250, paidAmount: 0, remainingAmount: 27250, billDate: '2026-01-18', dueDate: '2026-02-17', status: BillStatus.PENDING, relatedOrderId: 'po002', createdAt: '2026-01-18' },
  { id: 'pb003', billNumber: 'AP-2025-008', supplierId: 's005', supplierName: '四川香料贸易有限公司', amount: 18000, paidAmount: 10000, remainingAmount: 8000, billDate: '2025-11-01', dueDate: '2025-12-31', status: BillStatus.OVERDUE, createdAt: '2025-11-01' },
]

export const receiptRecordsData: ReceiptRecord[] = [
  { id: 'rr001', receiptNumber: 'RC-2026-001', customerId: 'c001', customerName: '上海美食食品有限公司', amount: 113000, paymentMethod: '银行转账', receiptDate: '2026-01-05', relatedBillIds: ['rb001'], createdBy: '李出纳', createdAt: '2026-01-05 09:30:00' },
  { id: 'rr002', receiptNumber: 'RC-2026-002', customerId: 'c003', customerName: '广州鲜之道贸易有限公司', amount: 33900, paymentMethod: '银行转账', receiptDate: '2026-01-18', relatedBillIds: ['rb003'], createdBy: '李出纳', createdAt: '2026-01-18 14:00:00' },
]

export const paymentRequestsData: PaymentRequest[] = [
  { id: 'pr001', requestNumber: 'PR-2026-001', supplierId: 's001', supplierName: '山东粮油供应有限公司', amount: 56500, reason: '采购原材料货款', status: PaymentRequestStatus.PAID, relatedBillIds: ['pb001'], requestDate: '2026-01-15', createdBy: '张会计', approvedBy: '王经理', approvedAt: '2026-01-15 11:00:00', createdAt: '2026-01-15 09:00:00' },
  { id: 'pr002', requestNumber: 'PR-2026-002', supplierId: 's003', supplierName: '内蒙古牧业有限公司', amount: 27250, reason: '采购牛奶货款', status: PaymentRequestStatus.PENDING, relatedBillIds: ['pb002'], requestDate: '2026-01-22', createdBy: '张会计', createdAt: '2026-01-22 10:00:00' },
]

export const paymentRecordsData: PaymentRecord[] = [
  { id: 'pm001', paymentNumber: 'PM-2026-001', supplierId: 's001', supplierName: '山东粮油供应有限公司', amount: 56500, paymentMethod: '银行转账', paymentDate: '2026-01-22', relatedBillIds: ['pb001'], relatedRequestId: 'pr001', createdBy: '李出纳', createdAt: '2026-01-22 14:00:00' },
]
