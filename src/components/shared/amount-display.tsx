import { cn } from '@/lib/utils'
import { formatAmount } from '@/lib/format'

interface AmountDisplayProps {
  value: number
  className?: string
  prefix?: string
}

export function AmountDisplay({ value, className, prefix = '¥' }: AmountDisplayProps) {
  return (
    <span className={cn('tabular-nums', value < 0 && 'text-destructive', className)}>
      {prefix}{formatAmount(Math.abs(value))}
    </span>
  )
}
