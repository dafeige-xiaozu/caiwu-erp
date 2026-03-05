import { Material } from '@/types'

export const materialsData: Material[] = [
  { id: 'm001', code: 'M001', name: '面粉（特级）', category: 'raw_material', specification: '25kg/袋', unit: 'bag', barcode: '6901234567001', minStock: 100, maxStock: 1000, enabled: true, createdAt: '2025-06-01' },
  { id: 'm002', code: 'M002', name: '白砂糖', category: 'raw_material', specification: '50kg/袋', unit: 'bag', barcode: '6901234567002', minStock: 50, maxStock: 500, enabled: true, createdAt: '2025-06-01' },
  { id: 'm003', code: 'M003', name: '食用油（大豆油）', category: 'raw_material', specification: '20L/桶', unit: 'bottle', barcode: '6901234567003', minStock: 30, maxStock: 300, enabled: true, createdAt: '2025-06-01' },
  { id: 'm004', code: 'M004', name: '鸡蛋', category: 'raw_material', specification: '30枚/箱', unit: 'box', barcode: '6901234567004', minStock: 50, maxStock: 200, enabled: true, createdAt: '2025-06-15' },
  { id: 'm005', code: 'M005', name: '牛奶（纯牛奶）', category: 'raw_material', specification: '250ml*24/箱', unit: 'box', barcode: '6901234567005', minStock: 20, maxStock: 150, enabled: true, createdAt: '2025-07-01' },
  { id: 'm006', code: 'M006', name: '月饼礼盒包装', category: 'packaging', specification: '8粒装/盒', unit: 'piece', barcode: '6901234567006', minStock: 500, maxStock: 5000, enabled: true, createdAt: '2025-07-15' },
  { id: 'm007', code: 'M007', name: '蛋糕坯（半成品）', category: 'semi_finished', specification: '8寸/个', unit: 'piece', barcode: '6901234567007', minStock: 20, maxStock: 100, enabled: true, createdAt: '2025-08-01' },
  { id: 'm008', code: 'P001', name: '奶油蛋糕', category: 'finished_product', specification: '8寸/盒', unit: 'box', barcode: '6901234567008', minStock: 10, maxStock: 50, enabled: true, createdAt: '2025-08-01' },
  { id: 'm009', code: 'P002', name: '手工曲奇饼干', category: 'finished_product', specification: '200g/罐', unit: 'piece', barcode: '6901234567009', minStock: 50, maxStock: 500, enabled: true, createdAt: '2025-08-15' },
  { id: 'm010', code: 'P003', name: '广式月饼（蛋黄莲蓉）', category: 'finished_product', specification: '125g/个', unit: 'piece', barcode: '6901234567010', minStock: 100, maxStock: 2000, enabled: true, createdAt: '2025-09-01' },
]
