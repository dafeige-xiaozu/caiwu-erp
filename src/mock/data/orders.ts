import { PurchaseOrder, SalesOrder, InboundRecord, OutboundRecord, StockRecord, OrderStatus } from '@/types'

export const purchaseOrdersData: PurchaseOrder[] = [
  {
    id: 'po001', orderNumber: 'PO-2026-001', supplierId: 's001', supplierName: '山东粮油供应有限公司',
    items: [
      { id: 'poi001', materialId: 'm001', materialCode: 'M001', materialName: '面粉（特级）', specification: '25kg/袋', unit: '袋', quantity: 200, unitPrice: 150, amount: 30000, taxRate: 0.13, taxAmount: 3900, totalAmount: 33900 },
      { id: 'poi002', materialId: 'm002', materialCode: 'M002', materialName: '白砂糖', specification: '50kg/袋', unit: '袋', quantity: 100, unitPrice: 200, amount: 20000, taxRate: 0.13, taxAmount: 2600, totalAmount: 22600 },
    ],
    totalAmount: 50000, taxAmount: 6500, grandTotal: 56500,
    status: OrderStatus.COMPLETED, orderDate: '2026-01-05', expectedDate: '2026-01-10',
    createdBy: '张会计', approvedBy: '王经理', createdAt: '2026-01-05 09:00:00',
  },
  {
    id: 'po002', orderNumber: 'PO-2026-002', supplierId: 's003', supplierName: '内蒙古牧业有限公司',
    items: [
      { id: 'poi003', materialId: 'm005', materialCode: 'M005', materialName: '牛奶（纯牛奶）', specification: '250ml*24/箱', unit: '箱', quantity: 500, unitPrice: 50, amount: 25000, taxRate: 0.09, taxAmount: 2250, totalAmount: 27250 },
    ],
    totalAmount: 25000, taxAmount: 2250, grandTotal: 27250,
    status: OrderStatus.APPROVED, orderDate: '2026-01-15', expectedDate: '2026-01-20',
    createdBy: '张会计', approvedBy: '王经理', createdAt: '2026-01-15 10:00:00',
  },
  {
    id: 'po003', orderNumber: 'PO-2026-003', supplierId: 's004', supplierName: '福建包装材料有限公司',
    items: [
      { id: 'poi004', materialId: 'm006', materialCode: 'M006', materialName: '月饼礼盒包装', specification: '8粒装/盒', unit: '个', quantity: 2000, unitPrice: 8, amount: 16000, taxRate: 0.13, taxAmount: 2080, totalAmount: 18080 },
    ],
    totalAmount: 16000, taxAmount: 2080, grandTotal: 18080,
    status: OrderStatus.PENDING, orderDate: '2026-01-20', expectedDate: '2026-02-01',
    createdBy: '张会计', createdAt: '2026-01-20 14:00:00',
  },
]

export const salesOrdersData: SalesOrder[] = [
  {
    id: 'so001', orderNumber: 'SO-2026-001', customerId: 'c001', customerName: '上海美食食品有限公司',
    items: [
      { id: 'soi001', materialId: 'm008', materialCode: 'P001', materialName: '奶油蛋糕', specification: '8寸/盒', unit: '盒', quantity: 500, unitPrice: 200, amount: 100000, taxRate: 0.13, taxAmount: 13000, totalAmount: 113000 },
      { id: 'soi002', materialId: 'm009', materialCode: 'P002', materialName: '手工曲奇饼干', specification: '200g/罐', unit: '罐', quantity: 2000, unitPrice: 50, amount: 100000, taxRate: 0.13, taxAmount: 13000, totalAmount: 113000 },
    ],
    totalAmount: 200000, taxAmount: 26000, grandTotal: 226000,
    status: OrderStatus.COMPLETED, orderDate: '2026-01-08', expectedDate: '2026-01-15',
    createdBy: '张会计', approvedBy: '王经理', createdAt: '2026-01-08 09:00:00',
  },
  {
    id: 'so002', orderNumber: 'SO-2026-002', customerId: 'c002', customerName: '北京好味来餐饮管理有限公司',
    items: [
      { id: 'soi003', materialId: 'm010', materialCode: 'P003', materialName: '广式月饼（蛋黄莲蓉）', specification: '125g/个', unit: '个', quantity: 1000, unitPrice: 50, amount: 50000, taxRate: 0.13, taxAmount: 6500, totalAmount: 56500 },
    ],
    totalAmount: 50000, taxAmount: 6500, grandTotal: 56500,
    status: OrderStatus.APPROVED, orderDate: '2026-01-12', expectedDate: '2026-01-20',
    createdBy: '张会计', approvedBy: '王经理', createdAt: '2026-01-12 11:00:00',
  },
  {
    id: 'so003', orderNumber: 'SO-2026-003', customerId: 'c004', customerName: '深圳绿源超市连锁有限公司',
    items: [
      { id: 'soi004', materialId: 'm008', materialCode: 'P001', materialName: '奶油蛋糕', specification: '8寸/盒', unit: '盒', quantity: 300, unitPrice: 200, amount: 60000, taxRate: 0.13, taxAmount: 7800, totalAmount: 67800 },
      { id: 'soi005', materialId: 'm009', materialCode: 'P002', materialName: '手工曲奇饼干', specification: '200g/罐', unit: '罐', quantity: 1000, unitPrice: 50, amount: 50000, taxRate: 0.13, taxAmount: 6500, totalAmount: 56500 },
    ],
    totalAmount: 110000, taxAmount: 14300, grandTotal: 124300,
    status: OrderStatus.DRAFT, orderDate: '2026-01-22', expectedDate: '2026-02-05',
    createdBy: '张会计', createdAt: '2026-01-22 15:00:00',
  },
]

export const inboundRecordsData: InboundRecord[] = [
  {
    id: 'ib001', inboundNumber: 'IB-2026-001', relatedOrderId: 'po001', relatedOrderNumber: 'PO-2026-001',
    supplierId: 's001', supplierName: '山东粮油供应有限公司', warehouseId: 'w001', warehouseName: '原材料仓库',
    items: [
      { id: 'ibi001', materialId: 'm001', materialCode: 'M001', materialName: '面粉（特级）', specification: '25kg/袋', unit: '袋', quantity: 200, unitPrice: 150, amount: 30000, batchNumber: 'B20260108-001', productionDate: '2026-01-05', expiryDate: '2026-07-05' },
      { id: 'ibi002', materialId: 'm002', materialCode: 'M002', materialName: '白砂糖', specification: '50kg/袋', unit: '袋', quantity: 100, unitPrice: 200, amount: 20000, batchNumber: 'B20260108-002', productionDate: '2026-01-03', expiryDate: '2027-01-03' },
    ],
    totalAmount: 50000, inboundDate: '2026-01-08', createdBy: '张会计', createdAt: '2026-01-08 14:00:00',
  },
]

export const outboundRecordsData: OutboundRecord[] = [
  {
    id: 'ob001', outboundNumber: 'OB-2026-001', relatedOrderId: 'so001', relatedOrderNumber: 'SO-2026-001',
    customerId: 'c001', customerName: '上海美食食品有限公司', warehouseId: 'w003', warehouseName: '成品仓库',
    items: [
      { id: 'obi001', materialId: 'm008', materialCode: 'P001', materialName: '奶油蛋糕', specification: '8寸/盒', unit: '盒', quantity: 500, unitPrice: 120, amount: 60000, batchNumber: 'B20260105-001' },
      { id: 'obi002', materialId: 'm009', materialCode: 'P002', materialName: '手工曲奇饼干', specification: '200g/罐', unit: '罐', quantity: 2000, unitPrice: 30, amount: 60000, batchNumber: 'B20260106-001' },
    ],
    totalAmount: 120000, outboundDate: '2026-01-10', createdBy: '张会计', createdAt: '2026-01-10 08:30:00',
  },
]

export const stockRecordsData: StockRecord[] = [
  { id: 'st001', materialId: 'm001', materialCode: 'M001', materialName: '面粉（特级）', specification: '25kg/袋', unit: '袋', warehouseId: 'w001', warehouseName: '原材料仓库', batchNumber: 'B20260108-001', productionDate: '2026-01-05', expiryDate: '2026-07-05', quantity: 150, unitCost: 150, totalCost: 22500 },
  { id: 'st002', materialId: 'm002', materialCode: 'M002', materialName: '白砂糖', specification: '50kg/袋', unit: '袋', warehouseId: 'w001', warehouseName: '原材料仓库', batchNumber: 'B20260108-002', productionDate: '2026-01-03', expiryDate: '2027-01-03', quantity: 80, unitCost: 200, totalCost: 16000 },
  { id: 'st003', materialId: 'm003', materialCode: 'M003', materialName: '食用油（大豆油）', specification: '20L/桶', unit: '桶', warehouseId: 'w001', warehouseName: '原材料仓库', batchNumber: 'B20251220-001', productionDate: '2025-12-15', expiryDate: '2026-06-15', quantity: 45, unitCost: 180, totalCost: 8100 },
  { id: 'st004', materialId: 'm004', materialCode: 'M004', materialName: '鸡蛋', specification: '30枚/箱', unit: '箱', warehouseId: 'w001', warehouseName: '原材料仓库', batchNumber: 'B20260120-001', productionDate: '2026-01-19', expiryDate: '2026-02-18', quantity: 60, unitCost: 45, totalCost: 2700 },
  { id: 'st005', materialId: 'm005', materialCode: 'M005', materialName: '牛奶（纯牛奶）', specification: '250ml*24/箱', unit: '箱', warehouseId: 'w001', warehouseName: '原材料仓库', batchNumber: 'B20260110-001', productionDate: '2026-01-08', expiryDate: '2026-04-08', quantity: 35, unitCost: 50, totalCost: 1750 },
  { id: 'st006', materialId: 'm006', materialCode: 'M006', materialName: '月饼礼盒包装', specification: '8粒装/盒', unit: '个', warehouseId: 'w002', warehouseName: '包装材料仓库', batchNumber: 'B20251201-001', productionDate: '2025-12-01', expiryDate: '2028-12-01', quantity: 1500, unitCost: 8, totalCost: 12000 },
  { id: 'st007', materialId: 'm008', materialCode: 'P001', materialName: '奶油蛋糕', specification: '8寸/盒', unit: '盒', warehouseId: 'w003', warehouseName: '成品仓库', batchNumber: 'B20260118-001', productionDate: '2026-01-18', expiryDate: '2026-01-25', quantity: 20, unitCost: 120, totalCost: 2400 },
  { id: 'st008', materialId: 'm009', materialCode: 'P002', materialName: '手工曲奇饼干', specification: '200g/罐', unit: '罐', warehouseId: 'w003', warehouseName: '成品仓库', batchNumber: 'B20260115-001', productionDate: '2026-01-15', expiryDate: '2026-07-15', quantity: 300, unitCost: 30, totalCost: 9000 },
  { id: 'st009', materialId: 'm010', materialCode: 'P003', materialName: '广式月饼（蛋黄莲蓉）', specification: '125g/个', unit: '个', warehouseId: 'w003', warehouseName: '成品仓库', batchNumber: 'B20260120-001', productionDate: '2026-01-20', expiryDate: '2026-04-20', quantity: 800, unitCost: 35, totalCost: 28000 },
]
