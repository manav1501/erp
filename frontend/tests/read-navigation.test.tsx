import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loginDestination, loginRedirect } from '../src/app/router/privateReadRoutes';
import {
  dateBaseline,
  isDirty,
  moneyBaseline,
  quantityBaseline,
} from '../src/components/forms/dirtyBaseline';
import { useReadList } from '../src/lib/query/useReadList';

const policy = {
  defaultSort: 'reference',
  sorts: ['reference', 'name'],
  filters: { state: (value: string) => value === 'active' || value === 'archived' },
};

function ListControls() {
  const { applied, searchInput, apply, clear } = useReadList(policy);
  const navigate = useNavigate();
  const { search } = useLocation();
  return (
    <>
      <label>
        Search <input {...searchInput} />
      </label>
      <button type="button" onClick={() => apply({ filters: { state: 'archived' } })}>
        Archive filter
      </button>
      <button type="button" onClick={() => apply({ page: 5 })}>
        Page five
      </button>
      <button type="button" onClick={() => void navigate(-1)}>
        Back
      </button>
      <button type="button" onClick={() => void navigate(1)}>
        Forward
      </button>
      <button type="button" onClick={clear}>
        Clear
      </button>
      <output>{applied ? search || 'default' : 'invalid'}</output>
    </>
  );
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('safe login destinations', () => {
  const warehouseId = 'a'.repeat(24);
  const query = (returnTo: string) => '?' + new URLSearchParams({ returnTo }).toString();
  it.each([
    '/app',
    '/app/settings',
    '/app?warehouseScope=active',
    `/app?warehouseId=${warehouseId}`,
  ])('allows %s', (route) => expect(loginDestination(query(route))).toBe(route));
  it.each([
    'https://example.test/app',
    '//example.test/app',
    '/app\\settings',
    '/app/%73ettings',
    '/app/settings\u0000',
    '/app/settings#tab',
    '/app/settings?tab=profile',
    '/app/settings/edit',
    '/app/other',
    '/app/products',
    '/app/settings/billing',
    '/app/reports/low-stock',
    '/app/../app/settings',
    '/app?warehouseId=bad',
    '/app?warehouseScope=active&warehouseScope=active',
    `/app?warehouseScope=active&warehouseId=${warehouseId}`,
    '/app?returnTo=/app/settings',
  ])('rejects %s at the guard and at login', (route) => {
    expect(loginDestination(query(route))).toBe('/app');
    expect(loginRedirect(route)).toBe('/login');
  });
  it('rejects repeated outer keys and additional outer parameters', () => {
    expect(loginDestination(query('/app/settings') + '&returnTo=%2Fapp')).toBe('/app');
    expect(loginDestination(query('/app/settings') + '&next=%2Fapp')).toBe('/app');
  });
});

describe('controlled read lists', () => {
  it('resets page once for a filter, restores history, and coalesces IME search into replace', () => {
    vi.useFakeTimers();
    render(
      <MemoryRouter initialEntries={['/app/items?q=old&page=4&state=active']}>
        <ListControls />
      </MemoryRouter>,
    );
    const search = screen.getByLabelText<HTMLInputElement>('Search');
    fireEvent.click(screen.getByText('Archive filter'));
    expect(screen.getByText('?q=old&state=archived')).toBeTruthy();
    fireEvent.click(screen.getByText('Page five'));
    expect(screen.getByText('?page=5&q=old&state=archived')).toBeTruthy();
    fireEvent.compositionStart(search);
    fireEvent.change(search, { target: { value: 'あ' } });
    act(() => vi.advanceTimersByTime(600));
    expect(screen.getByText('?page=5&q=old&state=archived')).toBeTruthy();
    fireEvent.compositionEnd(search, { data: 'あ' });
    act(() => vi.advanceTimersByTime(299));
    expect(screen.getByText('?page=5&q=old&state=archived')).toBeTruthy();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText('?q=%E3%81%82&state=archived')).toBeTruthy();
    fireEvent.change(search, { target: { value: 'pending' } });
    fireEvent.click(screen.getByText('Back'));
    act(() => vi.advanceTimersByTime(400));
    expect(search.value).toBe('old');
    expect(screen.getByText('?q=old&state=archived')).toBeTruthy();
  });

  it('does not silently fetch defaults for an invalid URL', () => {
    render(
      <MemoryRouter initialEntries={['/items?state=bad']}>
        <ListControls />
      </MemoryRouter>,
    );
    expect(screen.getByText('invalid')).toBeTruthy();
    fireEvent.click(screen.getByText('Archive filter'));
    expect(screen.getByText('invalid')).toBeTruthy();
    fireEvent.click(screen.getByText('Clear'));
    expect(screen.getByText('default')).toBeTruthy();
  });

  it('does not resurrect unapplied search when history returns to the same entry', () => {
    vi.useFakeTimers();
    render(
      <MemoryRouter initialEntries={['/items?q=first', '/items?q=second']} initialIndex={0}>
        <ListControls />
      </MemoryRouter>,
    );
    const search = screen.getByLabelText<HTMLInputElement>('Search');
    fireEvent.change(search, { target: { value: 'unapplied' } });
    fireEvent.click(screen.getByText('Forward'));
    expect(search.value).toBe('second');
    fireEvent.click(screen.getByText('Back'));
    act(() => vi.advanceTimersByTime(300));
    expect(search.value).toBe('first');
    expect(screen.getByText('?q=first')).toBeTruthy();
  });
});

it('keeps date-only, blank and explicit numeric values distinct in dirty baselines', () => {
  expect(isDirty({ qty: quantityBaseline(null) }, { qty: '0' })).toBe(true);
  expect(quantityBaseline(0)).toBe('0');
  expect(moneyBaseline(1, 2)).toBe('0.01');
  expect(moneyBaseline(9_000_000_000_000, 2)).toBe('90000000000.00');
  expect(moneyBaseline(0, 0)).toBe('0');
  expect(dateBaseline('2024-02-29')).toBe('2024-02-29');
  expect(() => dateBaseline('2026-02-29')).toThrow();
});
