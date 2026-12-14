import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LandingPage } from '../src/pages/public/LandingPage';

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
      ).toHaveLength(3);
      const images = screen.getAllByRole('img');
      expect(images).toHaveLength(3);
      for (const image of images) {
        expect(image.getAttribute('viewBox')).toBe('0 0 640 320');
        expect(image.querySelector('title')?.textContent).toContain('not an application capture');
      }
      expect(screen.getAllByRole('link', { name: /explore demo/i })[0]?.getAttribute('href')).toBe(
        '/demo',
      );
      expect(fetch).not.toHaveBeenCalled();
    } finally {
      fetch.mockRestore();
    }
  });
});
