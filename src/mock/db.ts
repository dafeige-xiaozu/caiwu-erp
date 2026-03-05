import { PaginatedResult, PaginationParams, FilterParams } from '@/types'
import { delay } from './delay'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TableData = Record<string, any>

class MockDatabase {
  private tables: Map<string, TableData[]> = new Map()

  init(tableName: string, data: TableData[]) {
    this.tables.set(tableName, [...data])
  }

  async getAll<T extends TableData>(
    tableName: string,
    filters?: FilterParams,
    pagination?: PaginationParams,
    sortField?: string,
    sortDirection?: 'asc' | 'desc'
  ): Promise<PaginatedResult<T>> {
    await delay(200)
    let data = [...(this.tables.get(tableName) || [])] as T[]

    // Apply keyword filter
    if (filters?.keyword) {
      const keyword = filters.keyword.toLowerCase()
      data = data.filter(item =>
        Object.values(item).some(val =>
          String(val).toLowerCase().includes(keyword)
        )
      )
    }

    // Apply status filter
    if (filters?.status) {
      data = data.filter(item => item.status === filters.status)
    }

    // Apply date range filter
    if (filters?.startDate) {
      data = data.filter(item => {
        const dateField = (item.date || item.createdAt || item.billDate || item.invoiceDate || item.orderDate) as string
        return dateField >= filters.startDate!
      })
    }
    if (filters?.endDate) {
      data = data.filter(item => {
        const dateField = (item.date || item.createdAt || item.billDate || item.invoiceDate || item.orderDate) as string
        return dateField <= filters.endDate!
      })
    }

    // Apply custom filters
    Object.entries(filters || {}).forEach(([key, value]) => {
      if (['keyword', 'status', 'startDate', 'endDate'].includes(key)) return
      if (value !== undefined && value !== null && value !== '') {
        data = data.filter(item => item[key] === value)
      }
    })

    // Sort
    if (sortField) {
      data.sort((a, b) => {
        const aVal = a[sortField] as string | number
        const bVal = b[sortField] as string | number
        const cmp = aVal > bVal ? 1 : aVal < bVal ? -1 : 0
        return sortDirection === 'desc' ? -cmp : cmp
      })
    }

    const total = data.length
    const page = pagination?.page || 1
    const pageSize = pagination?.pageSize || 10
    const startIndex = (page - 1) * pageSize
    const paginatedData = data.slice(startIndex, startIndex + pageSize)

    return {
      data: paginatedData,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    }
  }

  async getById<T extends TableData>(tableName: string, id: string): Promise<T | null> {
    await delay(150)
    const data = this.tables.get(tableName) || []
    return (data.find(item => item.id === id) as T) || null
  }

  async create<T extends TableData>(tableName: string, record: T): Promise<T> {
    await delay(200)
    const data = this.tables.get(tableName) || []
    data.unshift(record)
    this.tables.set(tableName, data)
    return record
  }

  async update<T extends TableData>(tableName: string, id: string, partial: Partial<T>): Promise<T | null> {
    await delay(200)
    const data = this.tables.get(tableName) || []
    const index = data.findIndex(item => item.id === id)
    if (index === -1) return null
    data[index] = { ...data[index], ...partial }
    return data[index] as T
  }

  async delete(tableName: string, id: string): Promise<boolean> {
    await delay(150)
    const data = this.tables.get(tableName) || []
    const index = data.findIndex(item => item.id === id)
    if (index === -1) return false
    data.splice(index, 1)
    this.tables.set(tableName, data)
    return true
  }

  getTable<T extends TableData>(tableName: string): T[] {
    return [...(this.tables.get(tableName) || [])] as T[]
  }
}

export const db = new MockDatabase()
