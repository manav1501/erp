import { useId, type ComponentPropsWithRef } from 'react';
import type { Currency } from '@stockroom/contracts';
import { FieldError } from './FormErrors';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { cn } from '../../lib/utils';

type Props = Omit<ComponentPropsWithRef<'input'>, 'children'> & {
  label: string;
  description?: string;
  errors?: string[];
};

export function TextField({
  id,
  label,
  description,
  errors = [],
  type = 'text',
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...input
}: Props) {
  const generated = useId();
  const controlId = id ?? generated;
  const descriptionId = `${controlId}-description`;
  const errorId = `${controlId}-error`;
  const references = [describedBy, description && descriptionId, errors.length > 0 && errorId]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="field grid gap-[var(--sr-field-stack-gap)]">
      <Label htmlFor={controlId}>{label}</Label>
      {description && (
        <p id={descriptionId} className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)] font-normal">
          {description}
        </p>
      )}
      <Input
        {...input}
        id={controlId}
        type={type}
        className={cn(className)}
        aria-describedby={references || undefined}
        aria-invalid={errors.length ? true : invalid}
      />
      <FieldError id={errorId} messages={errors} />
    </div>
  );
}

// Keep raw editor text; the owning form chooses when and how to parse it.
type TypedProps = Omit<Props, 'type' | 'inputMode'>;

export function QuantityField(props: TypedProps) {
  return <TextField {...props} inputMode="numeric" />;
}

export function MoneyField({ currency, ...props }: TypedProps & { currency: Currency }) {
  const defaultDescription =
    currency.minorUnit === 0
      ? `Enter a whole amount in ${currency.code}.`
      : `Enter an amount in ${currency.code} with up to ${currency.minorUnit} decimal places.`;
  return (
    <TextField
      description={defaultDescription}
      {...props}
      inputMode={currency.minorUnit === 0 ? 'numeric' : 'decimal'}
    />
  );
}

export function DateField(props: TypedProps) {
  return <TextField {...props} type="date" />;
}
