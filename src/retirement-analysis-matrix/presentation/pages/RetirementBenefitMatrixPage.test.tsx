// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { GenerateRetirementBenefitMatrixRequest } from '../../application/models/GenerateRetirementBenefitMatrixModels';
import { CLAIMING_AGES } from '../../domain/rules/BenefitRules';
import { RetirementBenefitMatrixPage } from './RetirementBenefitMatrixPage';

describe('RetirementBenefitMatrixPage', () => {
  it('renders matrix results from the shared request without rendering inputs', () => {
    const request: GenerateRetirementBenefitMatrixRequest = {
      expectedLifeExpectancyAge: 70,
      estimates: CLAIMING_AGES.map((age) => ({
        age,
        monthlyBenefitAmount: 1500 + (age - 62) * 100,
      })),
    };
    const { container } = render(
      <RetirementBenefitMatrixPage request={request} />,
    );

    expect(screen.getByRole('table')).toBeTruthy();
    expect(container.querySelector('form')).toBeNull();
    expect(
      screen.getByRole('region', {
        name: 'Retirement benefit matrix results',
      }),
    ).toBeTruthy();
  });
});
