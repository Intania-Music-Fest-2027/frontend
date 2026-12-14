import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/utils/cn'

import { DASHBOARD_CARD_CLASS } from '../const'

export interface NumberBoxProps {
  label: string
  value: number
  className?: string
}

export const NumberBox = ({ label, value, className }: NumberBoxProps) => {
  return (
    <Card className={cn(DASHBOARD_CARD_CLASS, 'py-5', className)}>
      <CardContent className="flex flex-col gap-1 px-5">
        <p className="text-3xl font-bold tracking-tight tabular-nums text-white">
          {value.toLocaleString()}
        </p>
        <h3 className="text-sm text-muted-foreground">{label}</h3>
      </CardContent>
    </Card>
  )
}
