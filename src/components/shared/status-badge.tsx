import { Badge } from '@/components/ui/badge'

interface StatusConfig {
  label: string
  variant: 'default' | 'secondary' | 'destructive' | 'outline'
}

interface StatusBadgeProps {
  status: string
  configMap: Record<string, StatusConfig>
}

export function StatusBadge({ status, configMap }: StatusBadgeProps) {
  const config = configMap[status] || { label: status, variant: 'outline' as const }
  return <Badge variant={config.variant}>{config.label}</Badge>
}

// 预置的状态配置
export const voucherStatusConfig: Record<string, StatusConfig> = {
  draft: { label: '草稿', variant: 'secondary' },
  pending: { label: '待审核', variant: 'outline' },
  approved: { label: '已审核', variant: 'default' },
  posted: { label: '已过账', variant: 'default' },
  rejected: { label: '已驳回', variant: 'destructive' },
}

export const billStatusConfig: Record<string, StatusConfig> = {
  pending: { label: '未结算', variant: 'outline' },
  partial: { label: '部分结算', variant: 'secondary' },
  settled: { label: '已结清', variant: 'default' },
  overdue: { label: '已逾期', variant: 'destructive' },
}

export const orderStatusConfig: Record<string, StatusConfig> = {
  draft: { label: '草稿', variant: 'secondary' },
  pending: { label: '待审批', variant: 'outline' },
  approved: { label: '已审批', variant: 'default' },
  partial: { label: '部分完成', variant: 'secondary' },
  completed: { label: '已完成', variant: 'default' },
  cancelled: { label: '已取消', variant: 'destructive' },
}

export const expenseStatusConfig: Record<string, StatusConfig> = {
  draft: { label: '草稿', variant: 'secondary' },
  pending_dept: { label: '待部门审批', variant: 'outline' },
  pending_finance: { label: '待财务审批', variant: 'outline' },
  pending_gm: { label: '待总经理审批', variant: 'outline' },
  approved: { label: '已审批', variant: 'default' },
  paid: { label: '已付款', variant: 'default' },
  rejected: { label: '已驳回', variant: 'destructive' },
}

export const invoiceStatusConfig: Record<string, StatusConfig> = {
  normal: { label: '正常', variant: 'default' },
  voided: { label: '已作废', variant: 'destructive' },
  red: { label: '已红冲', variant: 'destructive' },
}

export const certificationStatusConfig: Record<string, StatusConfig> = {
  uncertified: { label: '未认证', variant: 'outline' },
  certified: { label: '已认证', variant: 'secondary' },
  deducted: { label: '已抵扣', variant: 'default' },
  transferred_out: { label: '已转出', variant: 'destructive' },
}

export const paymentRequestStatusConfig: Record<string, StatusConfig> = {
  draft: { label: '草稿', variant: 'secondary' },
  pending: { label: '待审批', variant: 'outline' },
  approved: { label: '已审批', variant: 'default' },
  paid: { label: '已付款', variant: 'default' },
  rejected: { label: '已驳回', variant: 'destructive' },
}
