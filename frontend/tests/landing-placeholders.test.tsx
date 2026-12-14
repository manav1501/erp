import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LandingPage } from '../src/pages/public/LandingPage';

beforeAll(() => {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
});

afterEach(cleanup);
describe('Landing placeholder presentation (real captures deferred)', () => {
  it('labels every illustration and keeps landing independent of operational data', () => {
    const fetch = vi.spyOn(globalThis, 'fetch');
    try {
      render(
        <MemoryRouter>
          <LandingPage />
        </MemoryRouter>,
      );
      expect(
        screen.getAllByText('Illustrative placeholder — not an application capture'),
      ).toHaveLength(2);
      const placeholders = screen
        .getAllByRole('img')
        .filter((image) => image.getAttribute('viewBox') === '0 0 640 320');
      expect(placeholders).toHaveLength(2);
      for (const image of placeholders) {
        expect(image.querySelector('title')?.textContent).toContain('not an application capture');
      }
      expect(screen.getAllByRole('link', { name: /^sign in$/i })[0]?.getAttribute('href')).toBe(
        '/login',
      );
      expect(screen.queryByRole('link', { name: /explore demo/i })).toBeNull();
      expect(fetch).not.toHaveBeenCalled();
    } finally {
      fetch.mockRestore();
    }
  });
});
