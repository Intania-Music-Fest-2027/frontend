import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/utils/cn'

export interface NumberBoxProps {
  label: string
  value: number
  className?: string
}

export const NumberBox = ({ label, value, className }: NumberBoxProps) => {
  return (
    <Card className={cn('py-5', className)}>
      <CardContent className="flex flex-col gap-1 px-5">
        <p className="text-3xl font-bold tracking-tight tabular-nums text-foreground">
          {value.toLocaleString()}
        </p>
        <h3 className="text-sm text-muted-foreground">{label}</h3>
      </CardContent>
    </Card>
  )
}
