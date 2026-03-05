import { create } from 'zustand'

interface TodoItem {
  id: string
  title: string
  description: string
  type: 'voucher' | 'expense' | 'payment' | 'warning'
  link: string
  createdAt: string
}

interface NotificationState {
  todos: TodoItem[]
  unreadCount: number
  setTodos: (todos: TodoItem[]) => void
  markRead: (id: string) => void
}

export const useNotificationStore = create<NotificationState>((set) => ({
  todos: [
    { id: 'n001', title: '待审核凭证', description: '记-2026-005 计提工资', type: 'voucher', link: '/ledger/vouchers/v005', createdAt: '2026-01-18' },
    { id: 'n002', title: '待审核凭证', description: '收-2026-001 收到B客户预付款', type: 'voucher', link: '/ledger/vouchers/v008', createdAt: '2026-01-25' },
    { id: 'n003', title: '报销单待审批', description: 'BX-2026-003 客户招待费 ¥2,800', type: 'expense', link: '/expense/approval/e003', createdAt: '2026-01-19' },
    { id: 'n004', title: '付款申请待审批', description: 'PR-2026-002 采购牛奶货款 ¥27,250', type: 'payment', link: '/receivable-payable/payment-requests/pr002', createdAt: '2026-01-22' },
    { id: 'n005', title: '效期预警', description: '鸡蛋(B20260120-001) 将于2026-02-18到期', type: 'warning', link: '/inventory/expiry-warning', createdAt: '2026-01-25' },
    { id: 'n006', title: '应收款逾期', description: '杭州食尚食品配送有限公司 逾期 ¥45,000', type: 'warning', link: '/receivable-payable/aging-analysis', createdAt: '2026-01-20' },
  ],
  unreadCount: 6,
  setTodos: (todos) => set({ todos, unreadCount: todos.length }),
  markRead: (id) => set(state => ({
    todos: state.todos.filter(t => t.id !== id),
    unreadCount: Math.max(0, state.unreadCount - 1),
  })),
}))
