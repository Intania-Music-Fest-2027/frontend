import { Skeleton } from '@/components/ui/skeleton'
import { ADMIN_CARD_SURFACE_CLASS, ADMIN_CARD_WRAPPER_CLASS } from '@/features/admin/const'
import { cn } from '@/utils/cn'

export interface AdminCardProps {
  children: React.ReactNode
  className?: string
  contentClassName?: string
  as?: 'div' | 'section'
}

export function AdminCard({
  children,
  className,
  contentClassName,
  as: Tag = 'div',
}: AdminCardProps) {
  return (
    <div className={cn(ADMIN_CARD_WRAPPER_CLASS, className)}>
      <Tag className={cn(ADMIN_CARD_SURFACE_CLASS, contentClassName)}>{children}</Tag>
    </div>
  )
}

export interface AdminSkeletonCardProps {
  className?: string
}

export function AdminSkeletonCard({ className }: AdminSkeletonCardProps) {
  return (
    <AdminCard contentClassName="p-5 sm:p-6">
      <Skeleton className={cn('w-full rounded-none bg-surface-pink', className)} />
    </AdminCard>
  )
}
