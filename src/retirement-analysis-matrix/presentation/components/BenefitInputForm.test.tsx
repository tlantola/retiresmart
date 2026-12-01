// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CLAIMING_AGES } from '../../domain/rules/BenefitRules';
import { BenefitInputForm } from './BenefitInputForm';

function createBenefitAmounts(): Record<number, string> {
  return Object.fromEntries(
    CLAIMING_AGES.map((age) => [age, String(1500 + (age - 62) * 100)]),
  ) as Record<number, string>;
}

describe('BenefitInputForm', () => {
  afterEach(cleanup);

  it('renders controlled values and notifies the owner about edits', () => {
    const onBenefitAmountChange = vi.fn();
    const onExpectedLifeExpectancyAgeChange = vi.fn();

    render(
      <BenefitInputForm
        benefitAmounts={createBenefitAmounts()}
        expectedLifeExpectancyAge="90"
        onBenefitAmountChange={onBenefitAmountChange}
        onExpectedLifeExpectancyAgeChange={onExpectedLifeExpectancyAgeChange}
        onCalculate={vi.fn()}
      />,
    );

    expect(
      (screen.getByLabelText(/Monthly Benefit at Age 62:/) as HTMLInputElement)
        .value,
    ).toBe('1500');
    expect(
      (
        screen.getByLabelText(
          /Expected Life Expectancy Age:/,
        ) as HTMLInputElement
      ).value,
    ).toBe('90');

    fireEvent.change(screen.getByLabelText(/Monthly Benefit at Age 62:/), {
      target: { value: '1700' },
    });
    fireEvent.change(screen.getByLabelText(/Expected Life Expectancy Age:/), {
      target: { value: '92' },
    });

    expect(onBenefitAmountChange).toHaveBeenCalledWith(62, '1700');
    expect(onExpectedLifeExpectancyAgeChange).toHaveBeenCalledWith('92');
  });

  it('submits the complete retirement benefit request from controlled values', () => {
    const onCalculate = vi.fn();
    const benefitAmounts = createBenefitAmounts();

    render(
      <BenefitInputForm
        benefitAmounts={benefitAmounts}
        expectedLifeExpectancyAge="90"
        onBenefitAmountChange={vi.fn()}
        onExpectedLifeExpectancyAgeChange={vi.fn()}
        onCalculate={onCalculate}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));

    expect(onCalculate).toHaveBeenCalledWith({
      expectedLifeExpectancyAge: 90,
      estimates: CLAIMING_AGES.map((age) => ({
        age,
        monthlyBenefitAmount: Number(benefitAmounts[age]),
      })),
    });
  });
});
