import type { GenerateRetirementBenefitMatrixRequest } from '../../application/models/GenerateRetirementBenefitMatrixModels';
import type { PersonalizedMonthlyRetirementBenefitEstimate } from '../../domain/models/RetirementBenefitModels';
import { CLAIMING_AGES } from '../../domain/rules/BenefitRules';

interface BenefitInputFormProps {
  benefitAmounts: Record<number, string>;
  expectedLifeExpectancyAge: string;
  onBenefitAmountChange: (age: number, amount: string) => void;
  onExpectedLifeExpectancyAgeChange: (age: string) => void;
  onCalculate: (request: GenerateRetirementBenefitMatrixRequest) => void;
}

export function BenefitInputForm({
  benefitAmounts,
  expectedLifeExpectancyAge,
  onBenefitAmountChange,
  onExpectedLifeExpectancyAgeChange,
  onCalculate,
}: BenefitInputFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const estimates: PersonalizedMonthlyRetirementBenefitEstimate[] =
      CLAIMING_AGES.map((age) => ({
        age,
        monthlyBenefitAmount: Number(benefitAmounts[age]),
      }));

    onCalculate({
      expectedLifeExpectancyAge: Number(expectedLifeExpectancyAge),
      estimates,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Monthly Benefit Amounts</h3>
      <div>
        {CLAIMING_AGES.map((age) => (
          <div key={age}>
            <label htmlFor={`benefit-${age}`}>
              Monthly Benefit at Age {age}:&nbsp;
            </label>

            <input
              id={`benefit-${age}`}
              type="number"
              value={benefitAmounts[age]}
              onChange={(e) => onBenefitAmountChange(age, e.target.value)}
            />
          </div>
        ))}{' '}
      </div>
      &nbsp;
      <div>
        <label htmlFor="expectedLifeExpectancyAge">
          Expected Life Expectancy Age:&nbsp;
        </label>

        <input
          id="expectedLifeExpectancyAge"
          type="number"
          value={expectedLifeExpectancyAge}
          onChange={(e) => onExpectedLifeExpectancyAgeChange(e.target.value)}
        />
      </div>
      <button type="submit">Calculate</button>
    </form>
  );
}
