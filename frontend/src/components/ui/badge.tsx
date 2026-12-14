import { cva, type VariantProps } from 'class-variance-authority';
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  Info,
  type LucideIcon,
} from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-[var(--sr-radius-full)] border px-2.5 py-0.5 text-[length:var(--sr-type-label-size)] font-medium leading-[var(--sr-type-label-leading)] whitespace-nowrap',
  {
    variants: {
      tone: {
        neutral:
          'bg-[var(--sr-color-neutral-surface)] text-[var(--sr-color-neutral-foreground)] border-[var(--sr-color-neutral-border)]',
        info: 'bg-[var(--sr-color-info-surface)] text-[var(--sr-color-info-foreground)] border-[var(--sr-color-info-border)]',
        success:
          'bg-[var(--sr-color-success-surface)] text-[var(--sr-color-success-foreground)] border-[var(--sr-color-success-border)]',
        warning:
          'bg-[var(--sr-color-warning-surface)] text-[var(--sr-color-warning-foreground)] border-[var(--sr-color-warning-border)]',
        danger:
          'bg-[var(--sr-color-danger-surface)] text-[var(--sr-color-danger-foreground)] border-[var(--sr-color-danger-border)]',
      },
    },
    defaultVariants: {
      tone: 'neutral',
    },
  },
);

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>['tone']>;

const toneIcons: Record<BadgeTone, LucideIcon | null> = {
  neutral: null,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: CircleAlert,
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    icon?: LucideIcon | false;
  };

export function Badge({ className, tone = 'neutral', icon, children, ...props }: BadgeProps) {
  const resolvedTone = tone ?? 'neutral';
  const Icon = icon === false ? null : (icon ?? toneIcons[resolvedTone]);
  return (
    <span className={cn(badgeVariants({ tone: resolvedTone }), className)} {...props}>
      {Icon && <Icon className="size-[var(--sr-icon-sm)]" aria-hidden strokeWidth={2} />}
      {children}
    </span>
  );
}

/** Map documented lifecycle / presentation states to badge tones (doc 26 §9). */
export function statusTone(label: string): BadgeTone {
  const value = label.trim().toLowerCase().replace(/[\s_]+/g, '-');
  if (
    ['draft', 'archived', 'inactive', 'cancelled', 'canceled', 'closed'].includes(value)
  ) {
    return 'neutral';
  }
  if (
    [
      'issued',
      'confirmed',
      'picked',
      'in-transit',
      'intransit',
      'reviewed',
      'pro',
      'info',
    ].includes(value)
  ) {
    return 'info';
  }
  if (['received', 'shipped', 'posted', 'active', 'success', 'accepted'].includes(value)) {
    return 'success';
  }
  if (
    [
      'partially-received',
      'partiallyreceived',
      'low-stock',
      'stale',
      'warning',
      'uncertain',
    ].includes(value)
  ) {
    return 'warning';
  }
  if (['failed', 'denied', 'invalid', 'error', 'danger'].includes(value)) {
    return 'danger';
  }
  return 'neutral';
}

export type StatusBadgeProps = Omit<BadgeProps, 'children' | 'tone'> & {
  label: string;
  tone?: BadgeTone;
};

export function StatusBadge({ label, tone, ...props }: StatusBadgeProps) {
  return (
    <Badge tone={tone ?? statusTone(label)} {...props}>
      {label}
    </Badge>
  );
}

export { badgeVariants };
