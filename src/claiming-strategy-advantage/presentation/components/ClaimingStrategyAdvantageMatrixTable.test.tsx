// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ClaimingStrategyAdvantageMatrix } from '../../domain/models/ClaimingStrategyAdvantageMatrixModels';
import { ClaimingStrategyAdvantageMatrixTable } from './ClaimingStrategyAdvantageMatrixTable';

describe('ClaimingStrategyAdvantageMatrixTable', () => {
  it('renders accessible age headers and signed values with distinct value classes', () => {
    const matrix: ClaimingStrategyAdvantageMatrix = {
      projectionAges: [70],
      claimingAges: [62, 67, 70],
      values: [[0, 3500, -5000]],
    };

    render(
      <ClaimingStrategyAdvantageMatrixTable
        baselineClaimingAge={62}
        matrix={matrix}
      />,
    );

    expect(screen.getByRole('table').textContent).toContain(
      'Cumulative benefit advantage compared with claiming at age 62.',
    );
    expect(
      screen.getByRole('columnheader', { name: 'Claim at age 67' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('rowheader', { name: 'Projection age 70' }),
    ).toBeTruthy();
    expect(screen.getByText('$0').className).toContain('advantage-neutral');
    expect(screen.getByText('+$3,500').className).toContain(
      'advantage-positive',
    );
    expect(screen.getByText('-$5,000').className).toContain(
      'advantage-negative',
    );
  });
});
