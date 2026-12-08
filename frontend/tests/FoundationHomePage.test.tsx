import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FoundationHomePage } from '../src/pages/public/FoundationHomePage';

describe('FoundationHomePage', () => {
  it('renders brand heading and contracts currency sample', () => {
    render(
      <MemoryRouter>
        <FoundationHomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /inventory foundation/i })).toBeTruthy();
    expect(screen.getByTestId('contracts-currency').textContent).toContain('INR');
  });
});
