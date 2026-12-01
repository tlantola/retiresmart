// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ClaimingStrategyAdvantageMatrix } from '../../domain/models/ClaimingStrategyAdvantageMatrixModels';
import { ClaimingStrategyAdvantageMatrixTable } from './ClaimingStrategyAdvantageMatrixTable';

describe('ClaimingStrategyAdvantageMatrixTable', () => {
  it('distinguishes row maxima from per-strategy break-even transitions', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [70, 71, 72],
      claimingAges: [62, 67, 68, 70],
      values: [
        [0, -100, -50, -500],
        [0, 200, 50, 200],
        [0, 300, 400, 100],
      ],
    };

    render(
      <ClaimingStrategyAdvantageMatrixTable
        baselineClaimingAge={62}
        matrix={matrix}
        breakEvenTransitions={[
          { claimingAge: 67, projectionAge: 71 },
          { claimingAge: 68, projectionAge: 71 },
          { claimingAge: 70, projectionAge: 71 },
        ]}
      />,
    );

    expect(screen.getByRole('table').textContent).toContain(
      'Cumulative benefit advantage compared with claiming at age 62.',
    );
    expect(
      screen.getByRole('columnheader', {
        name: /Claim at age 67.*Break-even: age 71/,
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole('columnheader', {
        name: /Claim at age 62.*not observed/,
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole('rowheader', { name: 'Projection age 71' }),
    ).toBeTruthy();

    const tiedRowMaximumCells = screen.getAllByText('+$200');
    expect(tiedRowMaximumCells).toHaveLength(2);
    for (const cell of tiedRowMaximumCells) {
      expect(cell.className).toContain('matrix-cell--row-maximum');
      expect(cell.className).toContain('advantage-break-even');
    }

    const breakEvenNotAtMaximum = screen.getByRole('cell', {
      name: /Break-even transition for claiming age 68 at projection age 71/,
    });
    expect(breakEvenNotAtMaximum.className).toContain('advantage-break-even');
    expect(breakEvenNotAtMaximum.className).not.toContain(
      'matrix-cell--row-maximum',
    );

    expect(screen.getByText('+$400').className).toContain(
      'matrix-cell--row-maximum',
    );
    expect(screen.getByText('+$50').className).toContain('advantage-positive');
    expect(screen.getByText('-$100').className).toContain('advantage-negative');
  });
});
