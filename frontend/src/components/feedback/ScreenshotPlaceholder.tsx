import { useId } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

export function ScreenshotPlaceholder({
  title,
  description,
  variant,
}: {
  title: string;
  description: string;
  variant: 'dashboard' | 'inventory' | 'fulfillment';
}) {
  const id = useId();
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-[length:var(--sr-type-body-size)]">{title}</CardTitle>
          <Badge tone="neutral" icon={false}>
            Placeholder
          </Badge>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <svg
          viewBox="0 0 640 320"
          role="img"
          aria-labelledby={id}
          className="w-full rounded-[var(--sr-radius-xl)] border border-[var(--sr-color-border-subtle)] shadow-[var(--sr-shadow-sm)]"
        >
          <title id={id}>{title}: illustrative placeholder, not an application capture</title>
          <rect width="640" height="320" fill="var(--sr-color-surface)" />
          <g fill="var(--sr-color-surface-muted)">
            <rect width="112" height="320" />
            <rect x="128" y="16" width="496" height="40" rx="6" />
            {variant === 'dashboard' ? (
              <>
                {[144, 304, 464].map((x) => (
                  <rect key={x} x={x} y="80" width="144" height="72" rx="6" />
                ))}
                <rect x="144" y="176" width="464" height="112" rx="6" />
              </>
            ) : variant === 'inventory' ? (
              <>
                {[80, 128, 176, 224, 272].map((y) => (
                  <rect key={y} x="144" y={y} width="464" height="24" rx="4" />
                ))}
              </>
            ) : (
              <>
                <rect x="144" y="80" width="264" height="208" rx="6" />
                <rect x="432" y="80" width="176" height="208" rx="6" />
              </>
            )}
          </g>
          <g fill="var(--sr-color-border-subtle)">
            {[24, 64, 104, 144, 184].map((y) => (
              <rect key={y} x="16" y={y} width="80" height="8" rx="4" />
            ))}
            <rect x="144" y="32" width="160" height="8" rx="4" />
          </g>
          <rect
            x="128"
            y="16"
            width="4"
            height="40"
            rx="2"
            fill="var(--sr-color-primary)"
          />
        </svg>
        <p className="mt-3 text-[length:var(--sr-type-caption-size)] text-[var(--sr-color-foreground-muted)]">
          Illustrative placeholder — not an application capture
        </p>
      </CardContent>
    </Card>
  );
}
