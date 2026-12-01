// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ClaimingStrategyAdvantagePage } from './ClaimingStrategyAdvantagePage';

describe('ClaimingStrategyAdvantagePage', () => {
  it('uses the default comparison ages and generates the advantage matrix', () => {
    render(<ClaimingStrategyAdvantagePage />);

    expect(
      (screen.getByLabelText('Baseline claiming age') as HTMLSelectElement)
        .value,
    ).toBe('62');
    expect(
      screen
        .getAllByRole('checkbox')
        .every((checkbox) => (checkbox as HTMLInputElement).checked),
    ).toBe(true);

    for (let claimingAge = 62; claimingAge <= 70; claimingAge += 1) {
      fireEvent.change(
        screen.getByLabelText(
          new RegExp(`Monthly Benefit at Age ${claimingAge}:`),
        ),
        {
          target: { value: String(1500 + (claimingAge - 62) * 100) },
        },
      );
    }

    fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));

    expect(screen.getByRole('table')).toBeTruthy();
    expect(screen.getAllByText('+$57,600').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('heading', { name: 'Benefit advantage by age' }),
    ).toBeTruthy();
  });
});
