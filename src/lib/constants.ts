export const APP_NAME = '财务管理系统'

export const DATE_FORMAT = 'YYYY-MM-DD'
export const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss'
export const MONTH_FORMAT = 'YYYY-MM'

export const PAGE_SIZES = [10, 20, 50, 100]
export const DEFAULT_PAGE_SIZE = 10

export const PAYMENT_METHODS = [
  { value: 'bank_transfer', label: '银行转账' },
  { value: 'cash', label: '现金' },
  { value: 'check', label: '支票' },
  { value: 'commercial_draft', label: '商业汇票' },
]

export const TAX_RATES = [
  { value: 0.13, label: '13%' },
  { value: 0.09, label: '9%' },
  { value: 0.06, label: '6%' },
  { value: 0.03, label: '3%' },
  { value: 0, label: '0%' },
]

export const AGING_BRACKETS = [
  { label: '0-30天', min: 0, max: 30 },
  { label: '31-60天', min: 31, max: 60 },
  { label: '61-90天', min: 61, max: 90 },
  { label: '91-180天', min: 91, max: 180 },
  { label: '180天以上', min: 181, max: null },
]

export const MATERIAL_CATEGORIES = [
  { value: 'raw_material', label: '原材料' },
  { value: 'packaging', label: '包装材料' },
  { value: 'semi_finished', label: '半成品' },
  { value: 'finished_product', label: '成品' },
  { value: 'auxiliary', label: '辅助材料' },
]

export const UNITS = [
  { value: 'kg', label: '千克' },
  { value: 'g', label: '克' },
  { value: 'ton', label: '吨' },
  { value: 'piece', label: '个' },
  { value: 'box', label: '箱' },
  { value: 'bag', label: '袋' },
  { value: 'bottle', label: '瓶' },
  { value: 'set', label: '套' },
]
