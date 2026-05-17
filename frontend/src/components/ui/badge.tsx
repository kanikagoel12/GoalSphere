import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'bg-blue-100 text-blue-800',
        success: 'bg-green-100 text-green-800',
        warning: 'bg-amber-100 text-amber-800',
        danger: 'bg-red-100 text-red-800',
        secondary: 'bg-slate-100 text-slate-700',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export function Badge({ className, variant, ...props }: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'secondary'> = {
    DRAFT: 'secondary',
    SUBMITTED: 'warning',
    APPROVED: 'success',
    REJECTED: 'danger',
    NOT_STARTED: 'secondary',
    ON_TRACK: 'default',
    COMPLETED: 'success',
  }
  return <Badge variant={map[status] || 'secondary'}>{status.replace('_', ' ')}</Badge>
}


