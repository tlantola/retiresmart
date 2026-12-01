// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { GenerateRetirementBenefitMatrixRequest } from '../../../retirement-analysis-matrix/application/models/GenerateRetirementBenefitMatrixModels';
import { CLAIMING_AGES } from '../../../retirement-analysis-matrix/domain/rules/BenefitRules';
import { ClaimingStrategyAdvantagePage } from './ClaimingStrategyAdvantagePage';

function createRequest(): GenerateRetirementBenefitMatrixRequest {
  return {
    expectedLifeExpectancyAge: 90,
    estimates: CLAIMING_AGES.map((age) => ({
      age,
      monthlyBenefitAmount: 1500 + (age - 62) * 100,
    })),
  };
}

describe('ClaimingStrategyAdvantagePage', () => {
  it('renders the shared request results and emits advantage control changes', () => {
    const onBaselineClaimingAgeChange = vi.fn();
    const onAdvantageClaimingAgesChange = vi.fn();
    const { container } = render(
      <ClaimingStrategyAdvantagePage
        request={createRequest()}
        baselineClaimingAge={62}
        advantageClaimingAges={CLAIMING_AGES}
        onBaselineClaimingAgeChange={onBaselineClaimingAgeChange}
        onAdvantageClaimingAgesChange={onAdvantageClaimingAgesChange}
      />,
    );

    expect(
      (screen.getByLabelText('Baseline claiming age') as HTMLSelectElement)
        .value,
    ).toBe('62');
    expect(
      screen
        .getAllByRole('checkbox')
        .every((checkbox) => (checkbox as HTMLInputElement).checked),
    ).toBe(true);
    expect(screen.getByRole('table')).toBeTruthy();
    expect(container.querySelector('form')).toBeNull();

    fireEvent.change(screen.getByLabelText('Baseline claiming age'), {
      target: { value: '67' },
    });
    fireEvent.click(screen.getByLabelText('Claim at age 62'));

    expect(onBaselineClaimingAgeChange).toHaveBeenCalledWith(67);
    expect(onAdvantageClaimingAgesChange).toHaveBeenCalledWith(
      CLAIMING_AGES.filter((age) => age !== 62),
    );
  });
});
