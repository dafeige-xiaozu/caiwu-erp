'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/page-header'
import { AmountDisplay } from '@/components/shared/amount-display'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

// -- Balance Sheet Data --
interface BalanceSheetItem {
  name: string
  level: number
  amount: number
  isBold?: boolean
}

const assetsData: BalanceSheetItem[] = [
  { name: '流动资产', level: 0, amount: 0, isBold: true },
  { name: '货币资金', level: 1, amount: 284500 },
  { name: '应收票据', level: 1, amount: 0 },
  { name: '应收账款', level: 1, amount: 226000 },
  { name: '预付账款', level: 1, amount: 0 },
  { name: '其他应收款', level: 1, amount: 5000 },
  { name: '原材料', level: 1, amount: 50000 },
  { name: '库存商品', level: 1, amount: 180000 },
  { name: '流动资产合计', level: 0, amount: 745500, isBold: true },
  { name: '非流动资产', level: 0, amount: 0, isBold: true },
  { name: '固定资产原值', level: 1, amount: 800000 },
  { name: '减：累计折旧', level: 1, amount: 120000 },
  { name: '固定资产净值', level: 1, amount: 680000 },
  { name: '无形资产', level: 1, amount: 50000 },
  { name: '非流动资产合计', level: 0, amount: 730000, isBold: true },
  { name: '资产总计', level: 0, amount: 1475500, isBold: true },
]

const liabilitiesEquityData: BalanceSheetItem[] = [
  { name: '流动负债', level: 0, amount: 0, isBold: true },
  { name: '短期借款', level: 1, amount: 100000 },
  { name: '应付账款', level: 1, amount: 56500 },
  { name: '预收账款', level: 1, amount: 50000 },
  { name: '应付职工薪酬', level: 1, amount: 140000 },
  { name: '应交税费', level: 1, amount: 19500 },
  { name: '其他应付款', level: 1, amount: 10000 },
  { name: '流动负债合计', level: 0, amount: 376000, isBold: true },
  { name: '非流动负债', level: 0, amount: 0, isBold: true },
  { name: '非流动负债合计', level: 0, amount: 0, isBold: true },
  { name: '负债合计', level: 0, amount: 376000, isBold: true },
  { name: '所有者权益', level: 0, amount: 0, isBold: true },
  { name: '实收资本', level: 1, amount: 1000000 },
  { name: '资本公积', level: 1, amount: 0 },
  { name: '盈余公积', level: 1, amount: 19500 },
  { name: '未分配利润', level: 1, amount: 80000 },
  { name: '所有者权益合计', level: 0, amount: 1099500, isBold: true },
  { name: '负债和所有者权益总计', level: 0, amount: 1475500, isBold: true },
]

// -- Income Statement Data --
interface IncomeItem {
  name: string
  level: number
  amount: number
  isBold?: boolean
  isLine?: boolean
}

const incomeData: IncomeItem[] = [
  { name: '一、营业收入', level: 0, amount: 200000, isBold: true },
  { name: '主营业务收入', level: 1, amount: 200000 },
  { name: '其他业务收入', level: 1, amount: 0 },
  { name: '减：营业成本', level: 0, amount: 120000, isBold: true },
  { name: '主营业务成本', level: 1, amount: 120000 },
  { name: '其他业务成本', level: 1, amount: 0 },
  { name: '营业税金及附加', level: 1, amount: 0 },
  { name: '减：销售费用', level: 0, amount: 60000, isBold: true },
  { name: '管理费用', level: 0, amount: 95000, isBold: true },
  { name: '财务费用', level: 0, amount: 3000, isBold: true },
  { name: '加：投资收益', level: 0, amount: 0, isBold: true },
  { name: '二、营业利润', level: 0, amount: -78000, isBold: true, isLine: true },
  { name: '加：营业外收入', level: 0, amount: 0 },
  { name: '减：营业外支出', level: 0, amount: 0 },
  { name: '三、利润总额', level: 0, amount: -78000, isBold: true, isLine: true },
  { name: '减：所得税费用', level: 0, amount: 0 },
  { name: '四、净利润', level: 0, amount: -78000, isBold: true, isLine: true },
]

// -- Cash Flow Data --
interface CashFlowItem {
  name: string
  level: number
  amount: number
  isBold?: boolean
  isLine?: boolean
}

const cashFlowData: CashFlowItem[] = [
  { name: '一、经营活动产生的现金流量', level: 0, amount: 0, isBold: true },
  { name: '销售商品、提供劳务收到的现金', level: 1, amount: 163000 },
  { name: '收到的税费返还', level: 1, amount: 0 },
  { name: '收到其他与经营活动有关的现金', level: 1, amount: 5000 },
  { name: '经营活动现金流入小计', level: 0, amount: 168000, isBold: true },
  { name: '购买商品、接受劳务支付的现金', level: 1, amount: 56500 },
  { name: '支付给职工以及为职工支付的现金', level: 1, amount: 0 },
  { name: '支付的各项税费', level: 1, amount: 0 },
  { name: '支付其他与经营活动有关的现金', level: 1, amount: 15000 },
  { name: '经营活动现金流出小计', level: 0, amount: 71500, isBold: true },
  { name: '经营活动产生的现金流量净额', level: 0, amount: 96500, isBold: true, isLine: true },
  { name: '二、投资活动产生的现金流量', level: 0, amount: 0, isBold: true },
  { name: '收回投资收到的现金', level: 1, amount: 0 },
  { name: '取得投资收益收到的现金', level: 1, amount: 0 },
  { name: '处置固定资产收到的现金', level: 1, amount: 0 },
  { name: '投资活动现金流入小计', level: 0, amount: 0, isBold: true },
  { name: '购建固定资产支付的现金', level: 1, amount: 0 },
  { name: '投资支付的现金', level: 1, amount: 0 },
  { name: '投资活动现金流出小计', level: 0, amount: 0, isBold: true },
  { name: '投资活动产生的现金流量净额', level: 0, amount: 0, isBold: true, isLine: true },
  { name: '三、筹资活动产生的现金流量', level: 0, amount: 0, isBold: true },
  { name: '吸收投资收到的现金', level: 1, amount: 0 },
  { name: '取得借款收到的现金', level: 1, amount: 0 },
  { name: '筹资活动现金流入小计', level: 0, amount: 0, isBold: true },
  { name: '偿还债务支付的现金', level: 1, amount: 0 },
  { name: '分配股利、利润支付的现金', level: 1, amount: 0 },
  { name: '筹资活动现金流出小计', level: 0, amount: 0, isBold: true },
  { name: '筹资活动产生的现金流量净额', level: 0, amount: 0, isBold: true, isLine: true },
  { name: '四、现金及现金等价物净增加额', level: 0, amount: 96500, isBold: true, isLine: true },
]

function renderReportRow(item: { name: string; level: number; amount: number; isBold?: boolean; isLine?: boolean }, index: number) {
  return (
    <TableRow key={index} className={item.isLine ? 'border-t-2' : ''}>
      <TableCell
        style={{ paddingLeft: `${item.level * 24 + 16}px` }}
        className={item.isBold ? 'font-medium' : ''}
      >
        {item.name}
      </TableCell>
      <TableCell className={`text-right ${item.isBold ? 'font-medium' : ''}`}>
        {item.amount !== 0 || item.isBold ? <AmountDisplay value={item.amount} /> : '-'}
      </TableCell>
    </TableRow>
  )
}

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('balance-sheet')

  const handleExport = () => {
    toast.success('导出功能开发中')
  }

  return (
    <div className="space-y-6">
      <PageHeader title="财务报表" description="查看资产负债表、利润表和现金流量表">
        <Button variant="outline" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          导出报表
        </Button>
      </PageHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="balance-sheet">资产负债表</TabsTrigger>
          <TabsTrigger value="income-statement">利润表</TabsTrigger>
          <TabsTrigger value="cash-flow">现金流量表</TabsTrigger>
        </TabsList>

        <TabsContent value="balance-sheet" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">资产负债表</CardTitle>
              <p className="text-sm text-muted-foreground">编制单位：示例公司  2026年1月31日  单位：元</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>资产</TableHead>
                        <TableHead className="text-right w-[140px]">期末余额</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {assetsData.map((item, index) => renderReportRow(item, index))}
                    </TableBody>
                  </Table>
                </div>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>负债和所有者权益</TableHead>
                        <TableHead className="text-right w-[140px]">期末余额</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {liabilitiesEquityData.map((item, index) => renderReportRow(item, index))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="income-statement" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">利润表</CardTitle>
              <p className="text-sm text-muted-foreground">编制单位：示例公司  2026年1月  单位：元</p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border max-w-2xl">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>项目</TableHead>
                      <TableHead className="text-right w-[140px]">本期金额</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {incomeData.map((item, index) => renderReportRow(item, index))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cash-flow" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">现金流量表</CardTitle>
              <p className="text-sm text-muted-foreground">编制单位：示例公司  2026年1月  单位：元</p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border max-w-2xl">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>项目</TableHead>
                      <TableHead className="text-right w-[140px]">本期金额</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cashFlowData.map((item, index) => renderReportRow(item, index))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
