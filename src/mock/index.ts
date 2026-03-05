import { db } from './db'
import { usersData } from './data/users'
import { accountsData } from './data/accounts'
import { vouchersData } from './data/vouchers'
import { customersData } from './data/customers'
import { suppliersData } from './data/suppliers'
import { materialsData } from './data/materials'
import { expensesData } from './data/expenses'
import { outputInvoicesData, inputInvoicesData } from './data/invoices'
import { purchaseOrdersData, salesOrdersData, inboundRecordsData, outboundRecordsData, stockRecordsData } from './data/orders'
import { warehousesData, accountingPeriods } from './data/settings'
import { receivableBillsData, payableBillsData, receiptRecordsData, paymentRequestsData, paymentRecordsData } from './data/receivables'

let initialized = false

export function initMockData() {
  if (initialized) return
  
  db.init('users', usersData)
  db.init('accounts', accountsData)
  db.init('vouchers', vouchersData)
  db.init('customers', customersData)
  db.init('suppliers', suppliersData)
  db.init('materials', materialsData)
  db.init('expenses', expensesData)
  db.init('outputInvoices', outputInvoicesData)
  db.init('inputInvoices', inputInvoicesData)
  db.init('purchaseOrders', purchaseOrdersData)
  db.init('salesOrders', salesOrdersData)
  db.init('inboundRecords', inboundRecordsData)
  db.init('outboundRecords', outboundRecordsData)
  db.init('stockRecords', stockRecordsData)
  db.init('warehouses', warehousesData)
  db.init('accountingPeriods', accountingPeriods)
  db.init('receivableBills', receivableBillsData)
  db.init('payableBills', payableBillsData)
  db.init('receiptRecords', receiptRecordsData)
  db.init('paymentRequests', paymentRequestsData)
  db.init('paymentRecords', paymentRecordsData)
  
  initialized = true
}

export { db }
