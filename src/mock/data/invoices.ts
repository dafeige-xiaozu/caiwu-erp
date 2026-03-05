import { OutputInvoice, InputInvoice, InvoiceType, InvoiceStatus, CertificationStatus } from '@/types'

export const outputInvoicesData: OutputInvoice[] = [
  {
    id: 'oi001', invoiceNumber: '12345678', invoiceCode: '3200221130', type: InvoiceType.VAT_SPECIAL,
    buyerName: '上海美食食品有限公司', buyerTaxNumber: '91310000XXXXXXXX1A',
    amount: 200000, taxRate: 0.13, taxAmount: 26000, totalAmount: 226000,
    invoiceDate: '2026-01-10', status: InvoiceStatus.NORMAL, relatedOrderId: 'so001',
    items: [
      { id: 'oii001', name: '奶油蛋糕', specification: '8寸/盒', unit: '盒', quantity: 500, unitPrice: 200, amount: 100000, taxRate: 0.13, taxAmount: 13000 },
      { id: 'oii002', name: '手工曲奇饼干', specification: '200g/罐', unit: '罐', quantity: 2000, unitPrice: 50, amount: 100000, taxRate: 0.13, taxAmount: 13000 },
    ],
    createdBy: '张会计', createdAt: '2026-01-10 10:00:00',
  },
  {
    id: 'oi002', invoiceNumber: '12345679', invoiceCode: '3200221130', type: InvoiceType.VAT_NORMAL,
    buyerName: '北京好味来餐饮管理有限公司', buyerTaxNumber: '91110000XXXXXXXX2B',
    amount: 50000, taxRate: 0.13, taxAmount: 6500, totalAmount: 56500,
    invoiceDate: '2026-01-15', status: InvoiceStatus.NORMAL,
    items: [
      { id: 'oii003', name: '广式月饼', specification: '125g/个', unit: '个', quantity: 1000, unitPrice: 50, amount: 50000, taxRate: 0.13, taxAmount: 6500 },
    ],
    createdBy: '张会计', createdAt: '2026-01-15 14:00:00',
  },
  {
    id: 'oi003', invoiceNumber: '12345680', invoiceCode: '3200221130', type: InvoiceType.ELECTRONIC,
    buyerName: '广州鲜之道贸易有限公司', buyerTaxNumber: '91440000XXXXXXXX3C',
    amount: 30000, taxRate: 0.13, taxAmount: 3900, totalAmount: 33900,
    invoiceDate: '2026-01-20', status: InvoiceStatus.VOIDED,
    items: [
      { id: 'oii004', name: '手工曲奇饼干', specification: '200g/罐', unit: '罐', quantity: 600, unitPrice: 50, amount: 30000, taxRate: 0.13, taxAmount: 3900 },
    ],
    createdBy: '张会计', createdAt: '2026-01-20 09:30:00',
  },
]

export const inputInvoicesData: InputInvoice[] = [
  {
    id: 'ii001', invoiceNumber: '87654321', invoiceCode: '3700221130', type: InvoiceType.VAT_SPECIAL,
    sellerName: '山东粮油供应有限公司', sellerTaxNumber: '91370000XXXXXXXX1A',
    amount: 50000, taxRate: 0.13, taxAmount: 6500, totalAmount: 56500,
    invoiceDate: '2026-01-08', status: InvoiceStatus.NORMAL, certificationStatus: CertificationStatus.DEDUCTED,
    certifiedDate: '2026-01-09',
    items: [
      { id: 'iii001', name: '特级面粉', specification: '25kg/袋', unit: '袋', quantity: 200, unitPrice: 150, amount: 30000, taxRate: 0.13, taxAmount: 3900 },
      { id: 'iii002', name: '白砂糖', specification: '50kg/袋', unit: '袋', quantity: 100, unitPrice: 200, amount: 20000, taxRate: 0.13, taxAmount: 2600 },
    ],
    createdBy: '张会计', createdAt: '2026-01-08 11:00:00',
  },
  {
    id: 'ii002', invoiceNumber: '87654322', invoiceCode: '3200221130', type: InvoiceType.VAT_SPECIAL,
    sellerName: '江苏调味品科技有限公司', sellerTaxNumber: '91320000XXXXXXXX2B',
    amount: 15000, taxRate: 0.13, taxAmount: 1950, totalAmount: 16950,
    invoiceDate: '2026-01-12', status: InvoiceStatus.NORMAL, certificationStatus: CertificationStatus.CERTIFIED,
    certifiedDate: '2026-01-13',
    items: [
      { id: 'iii003', name: '酱油', specification: '5L/桶', unit: '桶', quantity: 100, unitPrice: 80, amount: 8000, taxRate: 0.13, taxAmount: 1040 },
      { id: 'iii004', name: '食用盐', specification: '500g/包', unit: '包', quantity: 500, unitPrice: 14, amount: 7000, taxRate: 0.13, taxAmount: 910 },
    ],
    createdBy: '张会计', createdAt: '2026-01-12 15:00:00',
  },
  {
    id: 'ii003', invoiceNumber: '87654323', invoiceCode: '1500221130', type: InvoiceType.VAT_SPECIAL,
    sellerName: '内蒙古牧业有限公司', sellerTaxNumber: '91150000XXXXXXXX3C',
    amount: 25000, taxRate: 0.09, taxAmount: 2250, totalAmount: 27250,
    invoiceDate: '2026-01-18', status: InvoiceStatus.NORMAL, certificationStatus: CertificationStatus.UNCERTIFIED,
    items: [
      { id: 'iii005', name: '纯牛奶', specification: '250ml*24/箱', unit: '箱', quantity: 500, unitPrice: 50, amount: 25000, taxRate: 0.09, taxAmount: 2250 },
    ],
    createdBy: '张会计', createdAt: '2026-01-18 10:30:00',
  },
]
