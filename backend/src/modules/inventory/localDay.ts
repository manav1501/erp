import { ApiProblem } from '../../http/apiResponse.js';

function invalid(): never {
  throw new ApiProblem(
    422,
    'INPUT_INVALID',
    'The date range cannot be resolved in the workspace timezone.',
  );
}
function utcDay(day: string): Date {
  const date = new Date(0);
  date.setUTCFullYear(
    Number(day.slice(0, 4)),
    Number(day.slice(5, 7)) - 1,
    Number(day.slice(8, 10)),
  );
  date.setUTCHours(0, 0, 0, 0);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || date.toISOString().slice(0, 10) !== day) invalid();
  return date;
}
/** Find the first representable instant in a calendar day, including midnight offset changes. */
export function localDayStart(day: string, timezone: string): Date {
  const nominal = utcDay(day).getTime();
  let formatter: Intl.DateTimeFormat;
  try {
    formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      era: 'short',
    });
  } catch {
    return invalid();
  }
  const local = (at: number) => {
    const parts = formatter.formatToParts(at);
    const get = (key: string) => parts.find((part) => part.type === key)?.value ?? '';
    return get('era') === 'AD'
      ? `${get('year').padStart(4, '0')}-${get('month')}-${get('day')}`
      : '0000-00-00';
  };
  const hour = 3_600_000;
  let previous = nominal - 48 * hour;
  for (let step = 1; step <= 96; step++) {
    const next = nominal - 48 * hour + step * hour;
    if (local(previous) < day && local(next) >= day) {
      let low = previous;
      let high = next;
      while (high - low > 1) {
        const middle = Math.floor((low + high) / 2);
        if (local(middle) < day) low = middle;
        else high = middle;
      }
      if (local(high) !== day) return invalid();
      return new Date(high);
    }
    previous = next;
  }
  return invalid();
}
/** Calendar day (YYYY-MM-DD) containing an instant, resolved in the workspace timezone. */
export function localDayKey(at: Date | number, timezone: string): string {
  let formatter: Intl.DateTimeFormat;
  try {
    formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      era: 'short',
    });
  } catch {
    return invalid();
  }
  const parts = formatter.formatToParts(at);
  const get = (key: string) => parts.find((part) => part.type === key)?.value ?? '';
  if (get('era') !== 'AD') return invalid();
  return `${get('year').padStart(4, '0')}-${get('month')}-${get('day')}`;
}

/** Shift a calendar day label by whole days without crossing any timezone instant math. */
export function shiftDay(day: string, deltaDays: number): string {
  const date = utcDay(day);
  date.setUTCDate(date.getUTCDate() + deltaDays);
  if (date.getUTCFullYear() < 1 || date.getUTCFullYear() > 9999) invalid();
  return date.toISOString().slice(0, 10);
}

export function eventDateRange(from: string | null, to: string | null, timezone: string) {
  const range: { $gte?: Date; $lt?: Date } = {};
  if (from) range.$gte = localDayStart(from, timezone);
  if (to) {
    const next = utcDay(to);
    next.setUTCDate(next.getUTCDate() + 1);
    if (next.getUTCFullYear() > 9999) invalid();
    range.$lt = localDayStart(next.toISOString().slice(0, 10), timezone);
  }
  if (range.$gte && range.$lt && range.$gte >= range.$lt) invalid();
  return range;
}
