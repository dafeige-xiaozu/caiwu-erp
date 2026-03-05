export interface Material {
  id: string
  code: string
  name: string
  category: string
  specification: string
  unit: string
  barcode?: string
  minStock: number
  maxStock: number
  enabled: boolean
  remark?: string
  createdAt: string
}

export interface Warehouse {
  id: string
  code: string
  name: string
  address: string
  manager: string
  phone: string
  enabled: boolean
  remark?: string
}

export enum OrderStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  PARTIAL = 'partial',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export const OrderStatusLabels: Record<OrderStatus, string> = {
  [OrderStatus.DRAFT]: '草稿',
  [OrderStatus.PENDING]: '待审批',
  [OrderStatus.APPROVED]: '已审批',
  [OrderStatus.PARTIAL]: '部分完成',
  [OrderStatus.COMPLETED]: '已完成',
  [OrderStatus.CANCELLED]: '已取消',
}

export interface OrderItem {
  id: string
  materialId: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  quantity: number
  unitPrice: number
  amount: number
  taxRate: number
  taxAmount: number
  totalAmount: number
  remark?: string
}

export interface PurchaseOrder {
  id: string
  orderNumber: string
  supplierId: string
  supplierName: string
  items: OrderItem[]
  totalAmount: number
  taxAmount: number
  grandTotal: number
  status: OrderStatus
  orderDate: string
  expectedDate: string
  createdBy: string
  approvedBy?: string
  remark?: string
  createdAt: string
}

export interface SalesOrder {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  items: OrderItem[]
  totalAmount: number
  taxAmount: number
  grandTotal: number
  status: OrderStatus
  orderDate: string
  expectedDate: string
  createdBy: string
  approvedBy?: string
  remark?: string
  createdAt: string
}

export interface InboundRecord {
  id: string
  inboundNumber: string
  relatedOrderId: string
  relatedOrderNumber: string
  supplierId: string
  supplierName: string
  warehouseId: string
  warehouseName: string
  items: InboundItem[]
  totalAmount: number
  inboundDate: string
  createdBy: string
  remark?: string
  createdAt: string
}

export interface InboundItem {
  id: string
  materialId: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  quantity: number
  unitPrice: number
  amount: number
  batchNumber: string
  productionDate: string
  expiryDate: string
}

export interface OutboundRecord {
  id: string
  outboundNumber: string
  relatedOrderId: string
  relatedOrderNumber: string
  customerId: string
  customerName: string
  warehouseId: string
  warehouseName: string
  items: OutboundItem[]
  totalAmount: number
  outboundDate: string
  createdBy: string
  remark?: string
  createdAt: string
}

export interface OutboundItem {
  id: string
  materialId: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  quantity: number
  unitPrice: number
  amount: number
  batchNumber: string
}

export interface StockRecord {
  id: string
  materialId: string
  materialCode: string
  materialName: string
  specification: string
  unit: string
  warehouseId: string
  warehouseName: string
  batchNumber: string
  productionDate: string
  expiryDate: string
  quantity: number
  unitCost: number
  totalCost: number
}

export interface StocktakingSheet {
  id: string
  sheetNumber: string
  warehouseId: string
  warehouseName: string
  planDate: string
  status: 'draft' | 'in_progress' | 'completed'
  items: StocktakingItem[]
  createdBy: string
  createdAt: string
}

export interface StocktakingItem {
  id: string
  materialId: string
  materialCode: string
  materialName: string
  systemQuantity: number
  actualQuantity: number
  difference: number
  remark?: string
}
