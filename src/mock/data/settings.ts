import { Warehouse } from '@/types'

export const warehousesData: Warehouse[] = [
  { id: 'w001', code: 'W001', name: '原材料仓库', address: '工厂A区1号库', manager: '张仓管', phone: '13800138010', enabled: true },
  { id: 'w002', code: 'W002', name: '包装材料仓库', address: '工厂A区2号库', manager: '李仓管', phone: '13800138011', enabled: true },
  { id: 'w003', code: 'W003', name: '成品仓库', address: '工厂B区1号库', manager: '王仓管', phone: '13800138012', enabled: true },
]

export const accountingPeriods = [
  { id: 'ap001', year: 2026, month: 1, name: '2026年1月', isClosed: false },
  { id: 'ap002', year: 2026, month: 2, name: '2026年2月', isClosed: false },
  { id: 'ap003', year: 2026, month: 3, name: '2026年3月', isClosed: false },
  { id: 'ap004', year: 2025, month: 12, name: '2025年12月', isClosed: true, closedAt: '2026-01-05 18:00:00' },
  { id: 'ap005', year: 2025, month: 11, name: '2025年11月', isClosed: true, closedAt: '2025-12-05 17:30:00' },
]
