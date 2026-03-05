export enum InvoiceType {
  VAT_SPECIAL = 'vat_special',
  VAT_NORMAL = 'vat_normal',
  ELECTRONIC = 'electronic',
}

export const InvoiceTypeLabels: Record<InvoiceType, string> = {
  [InvoiceType.VAT_SPECIAL]: '增值税专用发票',
  [InvoiceType.VAT_NORMAL]: '增值税普通发票',
  [InvoiceType.ELECTRONIC]: '电子发票',
}

export enum InvoiceStatus {
  NORMAL = 'normal',
  VOIDED = 'voided',
  RED = 'red',
}

export const InvoiceStatusLabels: Record<InvoiceStatus, string> = {
  [InvoiceStatus.NORMAL]: '正常',
  [InvoiceStatus.VOIDED]: '已作废',
  [InvoiceStatus.RED]: '已红冲',
}

export enum CertificationStatus {
  UNCERTIFIED = 'uncertified',
  CERTIFIED = 'certified',
  DEDUCTED = 'deducted',
  TRANSFERRED_OUT = 'transferred_out',
}

export const CertificationStatusLabels: Record<CertificationStatus, string> = {
  [CertificationStatus.UNCERTIFIED]: '未认证',
  [CertificationStatus.CERTIFIED]: '已认证',
  [CertificationStatus.DEDUCTED]: '已抵扣',
  [CertificationStatus.TRANSFERRED_OUT]: '已转出',
}

export interface OutputInvoice {
  id: string
  invoiceNumber: string
  invoiceCode: string
  type: InvoiceType
  buyerName: string
  buyerTaxNumber: string
  amount: number
  taxRate: number
  taxAmount: number
  totalAmount: number
  invoiceDate: string
  status: InvoiceStatus
  relatedOrderId?: string
  items: InvoiceItem[]
  createdBy: string
  createdAt: string
  remark?: string
}

export interface InputInvoice {
  id: string
  invoiceNumber: string
  invoiceCode: string
  type: InvoiceType
  sellerName: string
  sellerTaxNumber: string
  amount: number
  taxRate: number
  taxAmount: number
  totalAmount: number
  invoiceDate: string
  status: InvoiceStatus
  certificationStatus: CertificationStatus
  certifiedDate?: string
  items: InvoiceItem[]
  createdBy: string
  createdAt: string
  remark?: string
}

export interface InvoiceItem {
  id: string
  name: string
  specification: string
  unit: string
  quantity: number
  unitPrice: number
  amount: number
  taxRate: number
  taxAmount: number
}

export interface VatDeclaration {
  id: string
  period: string
  outputTaxAmount: number
  inputTaxAmount: number
  transferOutAmount: number
  taxPayable: number
  status: 'draft' | 'submitted'
  createdAt: string
}
