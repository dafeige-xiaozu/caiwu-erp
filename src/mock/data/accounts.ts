import { Account, AccountCategory } from '@/types'

export const accountsData: Account[] = [
  // 资产类 1xxx
  { id: 'a001', code: '1001', name: '库存现金', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a002', code: '1002', name: '银行存款', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: false, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a003', code: '100201', name: '银行存款-工商银行', category: AccountCategory.ASSET, parentId: 'a002', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a004', code: '100202', name: '银行存款-建设银行', category: AccountCategory.ASSET, parentId: 'a002', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a005', code: '1122', name: '应收账款', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: ['customer'], enabled: true, balanceDirection: 'debit' },
  { id: 'a006', code: '1123', name: '预付账款', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: ['supplier'], enabled: true, balanceDirection: 'debit' },
  { id: 'a007', code: '1221', name: '其他应收款', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a008', code: '1401', name: '材料采购', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a009', code: '1403', name: '原材料', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a010', code: '1405', name: '库存商品', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a011', code: '1601', name: '固定资产', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a012', code: '1602', name: '累计折旧', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a013', code: '1701', name: '无形资产', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a014', code: '1131', name: '应收票据', category: AccountCategory.ASSET, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  
  // 负债类 2xxx
  { id: 'a020', code: '2001', name: '短期借款', category: AccountCategory.LIABILITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a021', code: '2202', name: '应付账款', category: AccountCategory.LIABILITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: ['supplier'], enabled: true, balanceDirection: 'credit' },
  { id: 'a022', code: '2203', name: '预收账款', category: AccountCategory.LIABILITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: ['customer'], enabled: true, balanceDirection: 'credit' },
  { id: 'a023', code: '2211', name: '应付职工薪酬', category: AccountCategory.LIABILITY, parentId: null, level: 1, isLeaf: false, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a024', code: '221101', name: '应付职工薪酬-工资', category: AccountCategory.LIABILITY, parentId: 'a023', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a025', code: '221102', name: '应付职工薪酬-社保', category: AccountCategory.LIABILITY, parentId: 'a023', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a026', code: '2221', name: '应交税费', category: AccountCategory.LIABILITY, parentId: null, level: 1, isLeaf: false, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a027', code: '222101', name: '应交税费-应交增值税(进项)', category: AccountCategory.LIABILITY, parentId: 'a026', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a028', code: '222102', name: '应交税费-应交增值税(销项)', category: AccountCategory.LIABILITY, parentId: 'a026', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a029', code: '222103', name: '应交税费-应交企业所得税', category: AccountCategory.LIABILITY, parentId: 'a026', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a030', code: '2241', name: '其他应付款', category: AccountCategory.LIABILITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  
  // 所有者权益类 3xxx
  { id: 'a040', code: '3001', name: '实收资本', category: AccountCategory.EQUITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a041', code: '3002', name: '资本公积', category: AccountCategory.EQUITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a042', code: '3101', name: '盈余公积', category: AccountCategory.EQUITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a043', code: '3103', name: '本年利润', category: AccountCategory.EQUITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a044', code: '3104', name: '利润分配-未分配利润', category: AccountCategory.EQUITY, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  
  // 成本类 4xxx/5xxx
  { id: 'a050', code: '4001', name: '生产成本', category: AccountCategory.COST, parentId: null, level: 1, isLeaf: false, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a051', code: '400101', name: '生产成本-直接材料', category: AccountCategory.COST, parentId: 'a050', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a052', code: '400102', name: '生产成本-直接人工', category: AccountCategory.COST, parentId: 'a050', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a053', code: '4101', name: '制造费用', category: AccountCategory.COST, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: ['department'], enabled: true, balanceDirection: 'debit' },
  
  // 损益类-收入 6xxx
  { id: 'a060', code: '6001', name: '主营业务收入', category: AccountCategory.REVENUE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a061', code: '6051', name: '其他业务收入', category: AccountCategory.REVENUE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a062', code: '6111', name: '投资收益', category: AccountCategory.REVENUE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  { id: 'a063', code: '6301', name: '营业外收入', category: AccountCategory.REVENUE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'credit' },
  
  // 损益类-费用 6xxx
  { id: 'a070', code: '6401', name: '主营业务成本', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a071', code: '6402', name: '其他业务成本', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a072', code: '6403', name: '营业税金及附加', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a073', code: '6601', name: '销售费用', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: false, auxiliaryAccounting: ['department'], enabled: true, balanceDirection: 'debit' },
  { id: 'a074', code: '660101', name: '销售费用-工资', category: AccountCategory.EXPENSE, parentId: 'a073', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a075', code: '660102', name: '销售费用-运输费', category: AccountCategory.EXPENSE, parentId: 'a073', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a076', code: '6602', name: '管理费用', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: false, auxiliaryAccounting: ['department'], enabled: true, balanceDirection: 'debit' },
  { id: 'a077', code: '660201', name: '管理费用-工资', category: AccountCategory.EXPENSE, parentId: 'a076', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a078', code: '660202', name: '管理费用-办公费', category: AccountCategory.EXPENSE, parentId: 'a076', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a079', code: '660203', name: '管理费用-折旧费', category: AccountCategory.EXPENSE, parentId: 'a076', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a080', code: '6603', name: '财务费用', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: false, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a081', code: '660301', name: '财务费用-利息支出', category: AccountCategory.EXPENSE, parentId: 'a080', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a082', code: '660302', name: '财务费用-手续费', category: AccountCategory.EXPENSE, parentId: 'a080', level: 2, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a083', code: '6711', name: '营业外支出', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
  { id: 'a084', code: '6801', name: '所得税费用', category: AccountCategory.EXPENSE, parentId: null, level: 1, isLeaf: true, auxiliaryAccounting: [], enabled: true, balanceDirection: 'debit' },
]
