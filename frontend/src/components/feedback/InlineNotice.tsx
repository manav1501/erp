import { AlertTriangle, CheckCircle2, CircleAlert, Info, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import type { BadgeTone } from '../ui/badge';

const icons: Record<BadgeTone, LucideIcon> = {
  neutral: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: CircleAlert,
};

const tones: Record<BadgeTone, string> = {
  neutral:
    'border-[var(--sr-color-neutral-border)] bg-[var(--sr-color-neutral-surface)] text-[var(--sr-color-neutral-foreground)]',
  info: 'border-[var(--sr-color-info-border)] bg-[var(--sr-color-info-surface)] text-[var(--sr-color-info-foreground)]',
  success:
    'border-[var(--sr-color-success-border)] bg-[var(--sr-color-success-surface)] text-[var(--sr-color-success-foreground)]',
  warning:
    'border-[var(--sr-color-warning-border)] bg-[var(--sr-color-warning-surface)] text-[var(--sr-color-warning-foreground)]',
  danger:
    'border-[var(--sr-color-danger-border)] bg-[var(--sr-color-danger-surface)] text-[var(--sr-color-danger-foreground)]',
};

type Props = {
  tone?: BadgeTone;
  title?: string;
  children: ReactNode;
  className?: string;
  role?: 'status' | 'alert';
};

export function InlineNotice({
  tone = 'info',
  title,
  children,
  className,
  role = tone === 'danger' || tone === 'warning' ? 'alert' : 'status',
}: Props) {
  const Icon = icons[tone];
  return (
    <div
      role={role}
      className={cn(
        'flex items-start gap-3 rounded-[var(--sr-radius-md)] border p-[var(--sr-layout-notice-padding)]',
        tones[tone],
        className,
      )}
    >
      <Icon className="mt-0.5 size-[var(--sr-icon-md)] shrink-0" aria-hidden strokeWidth={2} />
      <div className="grid gap-1 min-w-0">
        {title && <p className="font-medium">{title}</p>}
        <div className="text-[length:var(--sr-type-small-size)] leading-[var(--sr-type-small-leading)]">
          {children}
        </div>
      </div>
    </div>
  );
}
