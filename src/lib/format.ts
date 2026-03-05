import dayjs from 'dayjs'
import numeral from 'numeral'

export function formatAmount(value: number): string {
  return numeral(value).format('0,0.00')
}

export function formatDate(value: string | Date): string {
  return dayjs(value).format('YYYY-MM-DD')
}

export function formatDateTime(value: string | Date): string {
  return dayjs(value).format('YYYY-MM-DD HH:mm:ss')
}

export function formatPercent(value: number): string {
  return numeral(value).format('0.00%')
}

export function formatNumber(value: number): string {
  return numeral(value).format('0,0')
}

export function parseAmount(value: string): number {
  return numeral(value).value() || 0
}
