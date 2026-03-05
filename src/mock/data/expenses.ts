import { ExpenseReport, ExpenseStatus, ExpenseType } from '@/types'

export const expensesData: ExpenseReport[] = [
  {
    id: 'e001', reportNumber: 'BX-2026-001', title: '1月北京出差差旅费', applicantId: '4', applicantName: '赵员工', department: '销售部', type: ExpenseType.TRAVEL,
    items: [
      { id: 'ei001', date: '2026-01-10', type: ExpenseType.TRAVEL, description: '高铁票 上海-北京', amount: 553, invoiceNumber: 'INV001' },
      { id: 'ei002', date: '2026-01-10', type: ExpenseType.TRAVEL, description: '酒店住宿2晚', amount: 800, invoiceNumber: 'INV002' },
      { id: 'ei003', date: '2026-01-11', type: ExpenseType.TRAVEL, description: '市内交通（打车）', amount: 150 },
    ],
    totalAmount: 1503, status: ExpenseStatus.APPROVED,
    submitDate: '2026-01-15',
    approvalHistory: [
      { id: 'ah001', approverName: '销售部主管', action: 'approve', comment: '出差属实，同意报销', timestamp: '2026-01-16 09:00:00' },
      { id: 'ah002', approverName: '王经理', action: 'approve', comment: '同意', timestamp: '2026-01-16 14:00:00' },
    ],
    createdAt: '2026-01-15 08:30:00',
  },
  {
    id: 'e002', reportNumber: 'BX-2026-002', title: '办公用品采购', applicantId: '4', applicantName: '赵员工', department: '销售部', type: ExpenseType.OFFICE,
    items: [
      { id: 'ei004', date: '2026-01-12', type: ExpenseType.OFFICE, description: '打印纸A4 5箱', amount: 250, invoiceNumber: 'INV003' },
      { id: 'ei005', date: '2026-01-12', type: ExpenseType.OFFICE, description: '签字笔2盒', amount: 60, invoiceNumber: 'INV004' },
    ],
    totalAmount: 310, status: ExpenseStatus.PAID,
    submitDate: '2026-01-13',
    approvalHistory: [
      { id: 'ah003', approverName: '销售部主管', action: 'approve', comment: '同意', timestamp: '2026-01-13 10:00:00' },
      { id: 'ah004', approverName: '王经理', action: 'approve', comment: '同意', timestamp: '2026-01-13 15:00:00' },
    ],
    createdAt: '2026-01-13 09:00:00',
  },
  {
    id: 'e003', reportNumber: 'BX-2026-003', title: '客户招待费', applicantId: '4', applicantName: '赵员工', department: '销售部', type: ExpenseType.ENTERTAINMENT,
    items: [
      { id: 'ei006', date: '2026-01-18', type: ExpenseType.ENTERTAINMENT, description: '客户晚宴', amount: 2800, invoiceNumber: 'INV005' },
    ],
    totalAmount: 2800, status: ExpenseStatus.PENDING_GM,
    submitDate: '2026-01-19',
    approvalHistory: [
      { id: 'ah005', approverName: '销售部主管', action: 'approve', comment: '业务需要', timestamp: '2026-01-19 10:00:00' },
    ],
    createdAt: '2026-01-19 09:00:00',
  },
  {
    id: 'e004', reportNumber: 'BX-2026-004', title: '1月通讯费', applicantId: '1', applicantName: '张会计', department: '财务部', type: ExpenseType.COMMUNICATION,
    items: [
      { id: 'ei007', date: '2026-01-20', type: ExpenseType.COMMUNICATION, description: '1月手机话费', amount: 200, invoiceNumber: 'INV006' },
    ],
    totalAmount: 200, status: ExpenseStatus.PENDING_DEPT,
    submitDate: '2026-01-21',
    approvalHistory: [],
    createdAt: '2026-01-21 08:00:00',
  },
  {
    id: 'e005', reportNumber: 'BX-2026-005', title: '培训课程费用', applicantId: '1', applicantName: '张会计', department: '财务部', type: ExpenseType.TRAINING,
    items: [
      { id: 'ei008', date: '2026-01-22', type: ExpenseType.TRAINING, description: '会计继续教育培训费', amount: 1500, invoiceNumber: 'INV007' },
    ],
    totalAmount: 1500, status: ExpenseStatus.DRAFT,
    submitDate: '',
    approvalHistory: [],
    createdAt: '2026-01-22 09:00:00',
  },
]
