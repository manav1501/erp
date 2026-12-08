import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { IdentitySelect } from '../src/components/forms/IdentitySelect';
import { ServerTable } from '../src/components/tables/ServerTable';
import { readUrl, writeReadUrl } from '../src/lib/query/readUrl';

describe('shared settings and list interfaces', () => {
  it('keeps selection separate from typed search and commits through the keyboard', () => {
    const pick = vi.fn();
    function Fixture() {
      const [search, setSearch] = useState('');
      return (
        <IdentitySelect
          label="Timezone"
          search={search}
          onSearch={setSearch}
          onPick={pick}
          state="ready"
          selection={{ id: 'UTC', label: 'UTC' }}
          options={[{ id: 'Asia/Kolkata', label: 'Asia/Kolkata' }]}
        />
      );
    }
    render(<Fixture />);
    const control = screen.getByRole('combobox', { name: 'Timezone' });
    fireEvent.focus(control);
    fireEvent.change(control, { target: { value: 'India' } });
    expect(screen.getByText('Selected UTC')).toBeTruthy();
    expect(pick).not.toHaveBeenCalled();
    fireEvent.keyDown(control, { key: 'ArrowDown' });
    fireEvent.keyDown(control, { key: 'Enter' });
    expect(pick).toHaveBeenCalledExactlyOnceWith({ id: 'Asia/Kolkata', label: 'Asia/Kolkata' });
  });

  it('keeps server page rows and total distinct, including beyond-page data', () => {
    const pageChange = vi.fn();
    const props = {
      caption: 'Example records',
      columns: [{ header: 'Reference', accessorKey: 'id' }],
      rowId: (row: { id: string }) => row.id,
      state: 'ready' as const,
      pageSize: 25,
      totalRows: 26,
      sorting: [],
      onPage: pageChange,
      onSort: vi.fn(),
    };
    const view = render(
      <ServerTable
        {...props}
        page={1}
        rows={Array.from({ length: 25 }, (_, index) => ({ id: 'Row ' + (index + 1) }))}
      />,
    );
    expect(screen.getAllByRole('row')).toHaveLength(26);
    expect(screen.getByText('26 matching results')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(pageChange).toHaveBeenCalledExactlyOnceWith(2, 25);
    view.rerender(<ServerTable {...props} page={2} rows={[{ id: 'Row 26' }]} />);
    expect(screen.getByRole('cell', { name: 'Row 26' })).toBeTruthy();
    expect(screen.getAllByRole('row')).toHaveLength(2);
    view.rerender(<ServerTable {...props} page={3} rows={[]} />);
    expect(screen.getByText('This page has no results.')).toBeTruthy();
    expect(screen.getByText('26 matching results')).toBeTruthy();
  });

  it('refuses duplicate and unknown search state and serializes parameters canonically', () => {
    const policy = {
      defaultSort: 'created-at',
      sorts: ['created-at', 'name'],
      filters: { status: (value: string) => value === 'active' },
    };
    expect(readUrl(new URLSearchParams('status=active&status=active'), policy)).toBeNull();
    expect(readUrl(new URLSearchParams('other=value'), policy)).toBeNull();
    const applied = readUrl(new URLSearchParams('status=active&page=2&sort=name'), policy);
    expect(applied).toMatchObject({
      page: 2,
      sort: 'name',
      filters: { status: 'active' },
    });
    expect(writeReadUrl(applied!, policy).toString()).toBe('page=2&sort=name&status=active');
  });
});
