// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from './App';

describe('App', () => {
  it('keeps the retirement matrix as the default and navigates to the advantage page', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'RetireSmart' })).toBeTruthy();
    expect(
      screen
        .getByRole('button', { name: 'Retirement benefit matrix' })
        .getAttribute('aria-current'),
    ).toBe('page');

    fireEvent.click(
      screen.getByRole('button', { name: 'Claiming strategy advantage' }),
    );

    expect(
      screen.getByRole('heading', { name: 'Claiming Strategy Advantage' }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole('button', { name: 'Claiming strategy advantage' })
        .getAttribute('aria-current'),
    ).toBe('page');
  });
});
